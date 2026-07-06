import { Api, HttpResponse } from './typings/api';
const workflowToEnvironment: Record<string, string> = {
    release: 'prom',
    dev: 'dev',
    pr: 'dev',
};

const excludeStatuses = [502, 503, 304, 504, 404];

type SafeFunction<T extends (...args: any[]) => Promise<any>> = T & {
    safe: (...args: Parameters<T>) => Promise<HttpResponse<any, any> | void>;
};

const safeWrapper = <T extends (...args: any[]) => Promise<HttpResponse<any, any>>>(
    fn: T,
    errorHandler: (error: any, ...args: Parameters<T>) => void = (e, ...args) =>
        console.error(`Error while calling ${fn.name}: `, e, ...args),
): SafeFunction<T> => {
    const safeFn = async (...args: Parameters<T>) => {
        try {
            await fn(...args);
        } catch (e) {
            if (!(e instanceof Response) || !excludeStatuses.includes(e.status)) {
                errorHandler(e, ...args);
            }
        }
    };

    return Object.assign(fn, { safe: safeFn });
};

const getStandUrl = () =>
    `https://content-diff.${
        process.env.SERVICE_ENVIRONMENT ||
        (process.env.WORKFLOW_NAME ? workflowToEnvironment[process.env.WORKFLOW_NAME] : 'prom')
    }.fine.sberdevices.ru`;

// const serializeError = async (e: HttpResponse<any, any> | string) => e;

export const getService = (serviceId: string, host?: string) => {
    if (process.env.DISABLE_CONTENT_DIFF === '1') {
        return {
            sendContentProps: safeWrapper(() => Promise.resolve({} as HttpResponse<any, any>)),
            sendPaths: safeWrapper(() => Promise.resolve({} as HttpResponse<any, any>)),
            sendNotFound: safeWrapper(() => Promise.resolve({} as HttpResponse<any, any>)),
            sendNotFoundByPath: safeWrapper(() => Promise.resolve({} as HttpResponse<any, any>)),
            getContentInfo: () => Promise.resolve(null),
            getContentInfoList: () => Promise.resolve([]),
        };
    }

    const version = process.env.SD_CI_OKD_APP_NAME;
    const appBuild = process.env.CI_COMMIT_SHORT_SHA;

    const baseUrl = host || process.env.CONTENT_DIFF_BASE_URL || getStandUrl();

    const api = new Api({
        baseUrl,
        customFetch: async (url, options) => {
            const response = await fetch(url, {
                ...options,
                headers: {
                    ...options?.headers,
                    cookie: `pr_auth_proxy_api_token=${process.env.PR_AUTH_PROXY_API_TOKEN}`,
                    'X-Service-Id': serviceId,
                },
            }).catch(
                (e) =>
                    ({
                        ok: false,
                        status: 0,
                        statusText: 'URL error',
                        text: () => Promise.resolve(null),
                        error: e as Error,
                    }) as unknown as Response,
            );

            if (!response.ok && (!excludeStatuses.includes(response.status) || !response.status)) {
                const resText = await response.text().catch(() => null);

                throw new Error(
                    `Failed to fetch data:${response.status !== 0 ? ` ${response.status}` : ''} ${
                        response.statusText
                    }` + (resText ? `. Text: ${resText}` : ''),
                );
            }

            return response;
        },
    });

    const getContentInfo = (type: string, id: string) =>
        api.v1
            .propsInfoList({ type, id })
            .then((r) => r.data)
            .catch(() => null);

    const getContentInfoList = () => api.v1.propsList().then((r) => r.data);

    const sendContentProps = safeWrapper(
        (type: string, id: string, data: object, path?: string) =>
            api.v1.propsCreate({ type, id, data, version, appBuild, path }),
        (e, type: string, id: string) => console.error(`Error while send props to CD ${type}:${id}:`, e),
    );

    const sendNotFound = safeWrapper(
        (type: string, id: string) => api.v1.propsCreate({ type, id, version, appBuild }),
        (e: any, type: string, id: string) => console.error(`Error while send not found to CD ${type}:${id}:`, e),
    );

    const sendPaths = safeWrapper(
        (type: string, paths: string[]) => api.v1.pathsCreate({ type, paths }),
        (e: any, type: string, paths: string[]) => console.error(`Error while sending paths to CD ${type}:`, e),
    );

    const sendNotFoundByPath = safeWrapper((path: string) => api.v1.propsNotFoundCreate({ path, appBuild, version }));

    return {
        sendContentProps,
        sendPaths,
        sendNotFound,
        sendNotFoundByPath,
        getContentInfo,
        getContentInfoList,
    };
};
