/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export type PathsRequest = {
    /** Тип путей */
    type: string;
    /** Список путей */
    paths: string[];
};

export type PropsType = {
    /** Идентификатор контента */
    id: string;
    /** Тип контента */
    type: string;
    /** Путь к контенту */
    path?: string;
    /** Данные контента */
    data?: object;
    /** Версия приложения */
    version?: string;
    /** Версия сборки приложения */
    appBuild?: string;
};

export type CreateServiceRequest = {
    /** Название сервиса */
    name: string;
    /** ID хука Mattermost */
    mattermostHookId?: string;
    /** Путь сервиса */
    servicePath?: string;
};

export type MattermostUser = {
    /** Имя пользователя в Mattermost */
    username: string;
};

export type CreateEnvironment = {
    /** ID хука Mattermost */
    mattermostHookId: string;
    /** Флаг отправки сообщений */
    sendMessages?: boolean;
    /** Токен авторизации для прокси */
    authProxyToken?: string;
};

export namespace V1 {
    /**
     * No description
     * @tags Paths
     * @name PathsCreate
     * @summary Обновить список путей для определенного типа
     * @request POST:/v1/paths
     */
    export namespace PathsCreate {
        export type RequestParams = {};
        export type RequestQuery = {};
        export type RequestBody = PathsRequest;
        export type RequestHeaders = {};
        export type ResponseBody = void;
    }

    /**
     * No description
     * @tags Props
     * @name PropsCreate
     * @summary Обновить или создать запись о свойствах контента
     * @request POST:/v1/props
     */
    export namespace PropsCreate {
        export type RequestParams = {};
        export type RequestQuery = {};
        export type RequestBody = PropsType;
        export type RequestHeaders = {};
        export type ResponseBody = void;
    }

    /**
     * No description
     * @tags Props
     * @name PropsList
     * @summary Получить все записи для данного сервиса
     * @request GET:/v1/props
     */
    export namespace PropsList {
        export type RequestParams = {};
        export type RequestQuery = {};
        export type RequestBody = never;
        export type RequestHeaders = {};
        export type ResponseBody = PropsType[];
    }

    /**
     * No description
     * @tags Props
     * @name PropsInfoList
     * @summary Получить информацию о времени создания и обновления записи
     * @request GET:/v1/props/info
     */
    export namespace PropsInfoList {
        export type RequestParams = {};
        export type RequestQuery = {
            /** Тип контента */
            type: string;
            /** Идентификатор контента */
            id: string;
        };
        export type RequestBody = never;
        export type RequestHeaders = {};
        export type ResponseBody = {
            /**
             * Время последнего обновления
             * @format date-time
             */
            updatedAt?: string;
            /**
             * Время создания
             * @format date-time
             */
            createdAt?: string;
            /** Порядковый номер записи для данного типа контента в рамках сервиса */
            sequenceNumber?: number;
        };
    }

    /**
     * No description
     * @tags Props
     * @name PropsFullInfoList
     * @summary Получить полную информацию о записи включая текущее и предыдущее состояние данных
     * @request GET:/v1/props/{serviceCode}/{externalType}/{sequenceNumber}/full-info
     */
    export namespace PropsFullInfoList {
        export type RequestParams = {
            /** Код сервиса */
            serviceCode: string;
            /** Тип контента */
            externalType: string;
            /** Порядковый номер записи для данного типа контента в рамках сервиса */
            sequenceNumber: number;
        };
        export type RequestQuery = {};
        export type RequestBody = never;
        export type RequestHeaders = {};
        export type ResponseBody = {
            /** ID PropsLog */
            id?: number;
            /** Тип контента */
            type?: string;
            /** Идентификатор контента */
            slug?: string;
            /**
             * Время последнего обновления
             * @format date-time
             */
            updatedAt?: string;
            /**
             * Время создания
             * @format date-time
             */
            createdAt?: string;
            /** Порядковый номер записи для данного типа контента в рамках сервиса */
            sequenceNumber?: number;
            /** Текущее состояние данных */
            currentData?: object;
            /** Предыдущее состояние данных */
            previousData?: object;
            /** Информация о версиях */
            versions?: {
                /** Количество версий */
                count?: number;
                /** Минимальная версия */
                min?: number;
                /** Максимальная версия */
                max?: number;
            };
        };
    }

    /**
     * No description
     * @tags Props
     * @name PropsNotFoundCreate
     * @summary Пометить контент как ненайденный по пути
     * @request POST:/v1/props/not-found
     */
    export namespace PropsNotFoundCreate {
        export type RequestParams = {};
        export type RequestQuery = {};
        export type RequestBody = {
            /** Путь к контенту (externalPath) */
            path: string;
            /** Версия приложения */
            version?: string;
            /** Версия сборки приложения */
            appBuild?: string;
            /** Среда выполнения */
            environment?: string;
        };
        export type RequestHeaders = {};
        export type ResponseBody = void;
    }

    /**
     * No description
     * @tags Versions
     * @name VersionsDetail
     * @summary Получить версию контента по внешнему типу, номеру последовательности и номеру версии
     * @request GET:/v1/versions/{serviceId}/{externalType}/{sequenceNumber}/{versionNumber}
     */
    export namespace VersionsDetail {
        export type RequestParams = {
            /** ID сервиса */
            serviceId: string;
            /** Внешний тип контента */
            externalType: string;
            /** Номер последовательности записи PropsLog */
            sequenceNumber: number;
            /** Номер версии */
            versionNumber: number;
        };
        export type RequestQuery = {};
        export type RequestBody = never;
        export type RequestHeaders = {};
        export type ResponseBody = {
            /** ID версии */
            id?: number;
            /** Номер версии */
            versionNumber?: number;
            /**
             * Время создания версии
             * @format date-time
             */
            createdAt?: string;
            /** Данные версии */
            data?: object;
            /** Версия приложения */
            appVersion?: string;
            /** Версия сборки приложения */
            appBuild?: string;
            /** URL скриншота */
            screenshotUrl?: string;
            /** URL скриншота диффа */
            diffScreenshotUrl?: string;
            propsLog?: {
                /** ID записи PropsLog */
                id?: number;
                /** Внешний тип контента */
                externalType?: string;
                /** Внешний ID контента */
                externalId?: string;
                /** Номер последовательности */
                sequenceNumber?: number;
                /**
                 * Время создания записи PropsLog
                 * @format date-time
                 */
                createdAt?: string;
            };
            previous?: {
                /** ID предыдущей версии */
                id?: number;
                /** Данные предыдущей версии */
                data?: object;
                /**
                 * Время создания предыдущей версии
                 * @format date-time
                 */
                createdAt?: string;
                /** URL скриншота предыдущей версии */
                screenshotUrl?: string;
                /** URL скриншота диффа предыдущей версии */
                diffScreenshotUrl?: string;
                /** Версия приложения предыдущей версии */
                appVersion?: string;
                /** Версия сборки предыдущей версии */
                appBuild?: string;
                /**
                 * Время последней ревалидации предыдущей версии
                 * @format date-time
                 */
                lastRevalidateAt?: string;
                /** Номер версии предыдущей версии */
                versionNumber?: number;
            } | null;
        };
    }
}

export namespace Services {
    /**
     * No description
     * @tags Services
     * @name ServicesCreate
     * @summary Создать новый сервис
     * @request POST:/services
     */
    export namespace ServicesCreate {
        export type RequestParams = {};
        export type RequestQuery = {};
        export type RequestBody = CreateServiceRequest;
        export type RequestHeaders = {};
        export type ResponseBody = {
            /** @example "ok" */
            status?: string;
            /** Код сервиса */
            code?: string;
        };
    }

    /**
     * No description
     * @tags Services
     * @name EnvironmentUpdate
     * @summary Обновить или создать окружение для сервиса
     * @request PUT:/services/{serviceId}/environment/{environmentName}
     */
    export namespace EnvironmentUpdate {
        export type RequestParams = {
            /** Код сервиса */
            serviceId: string;
            /** Название окружения */
            environmentName: string;
        };
        export type RequestQuery = {};
        export type RequestBody = CreateEnvironment;
        export type RequestHeaders = {};
        export type ResponseBody = void;
    }

    /**
     * No description
     * @tags Services
     * @name EnvironmentQaUsersCreate
     * @summary Добавить QA пользователя в окружение
     * @request POST:/services/{serviceId}/environment/{environmentName}/qa-users
     */
    export namespace EnvironmentQaUsersCreate {
        export type RequestParams = {
            /** Код сервиса */
            serviceId: string;
            /** Название окружения */
            environmentName: string;
        };
        export type RequestQuery = {};
        export type RequestBody = MattermostUser;
        export type RequestHeaders = {};
        export type ResponseBody = void;
    }

    /**
     * No description
     * @tags Services
     * @name EnvironmentQaUsersDelete
     * @summary Удалить QA пользователя из окружения
     * @request DELETE:/services/{serviceId}/environment/{environmentName}/qa-users/{username}
     */
    export namespace EnvironmentQaUsersDelete {
        export type RequestParams = {
            /** Код сервиса */
            serviceId: string;
            /** Название окружения */
            environmentName: string;
            /** Имя пользователя для удаления */
            username: string;
        };
        export type RequestQuery = {};
        export type RequestBody = never;
        export type RequestHeaders = {};
        export type ResponseBody = void;
    }

    /**
     * No description
     * @tags Services
     * @name ServicesDetail
     * @summary Получить информацию о сервисе
     * @request GET:/services/{serviceId}
     */
    export namespace ServicesDetail {
        export type RequestParams = {
            /** Код сервиса */
            serviceId: string;
        };
        export type RequestQuery = {};
        export type RequestBody = never;
        export type RequestHeaders = {};
        export type ResponseBody = {
            name?: string;
            environments?: {
                name?: string;
                qaUsers?: {
                    username?: string;
                }[];
            }[];
        };
    }
}

export type QueryParamsType = Record<string | number, any>;
export type ResponseFormat = keyof Omit<Body, 'body' | 'bodyUsed'>;

export interface FullRequestParams extends Omit<RequestInit, 'body'> {
    /** set parameter to `true` for call `securityWorker` for this request */
    secure?: boolean;
    /** request path */
    path: string;
    /** content type of request body */
    type?: ContentType;
    /** query params */
    query?: QueryParamsType;
    /** format of response (i.e. response.json() -> format: "json") */
    format?: ResponseFormat;
    /** request body */
    body?: unknown;
    /** base url */
    baseUrl?: string;
    /** request cancellation token */
    cancelToken?: CancelToken;
}

export type RequestParams = Omit<FullRequestParams, 'body' | 'method' | 'query' | 'path'>;

export interface ApiConfig<SecurityDataType = unknown> {
    baseUrl?: string;
    baseApiParams?: Omit<RequestParams, 'baseUrl' | 'cancelToken' | 'signal'>;
    securityWorker?: (securityData: SecurityDataType | null) => Promise<RequestParams | void> | RequestParams | void;
    customFetch?: typeof fetch;
}

export interface HttpResponse<D extends unknown, E extends unknown = unknown> extends Response {
    data: D;
    error: E;
}

type CancelToken = Symbol | string | number;

export enum ContentType {
    Json = 'application/json',
    JsonApi = 'application/vnd.api+json',
    FormData = 'multipart/form-data',
    UrlEncoded = 'application/x-www-form-urlencoded',
    Text = 'text/plain',
}

export class HttpClient<SecurityDataType = unknown> {
    public baseUrl: string = 'http://localhost:3000';
    private securityData: SecurityDataType | null = null;
    private securityWorker?: ApiConfig<SecurityDataType>['securityWorker'];
    private abortControllers = new Map<CancelToken, AbortController>();
    private customFetch = (...fetchParams: Parameters<typeof fetch>) => fetch(...fetchParams);

    private baseApiParams: RequestParams = {
        credentials: 'same-origin',
        headers: {},
        redirect: 'follow',
        referrerPolicy: 'no-referrer',
    };

    constructor(apiConfig: ApiConfig<SecurityDataType> = {}) {
        Object.assign(this, apiConfig);
    }

    public setSecurityData = (data: SecurityDataType | null) => {
        this.securityData = data;
    };

    protected encodeQueryParam(key: string, value: any) {
        const encodedKey = encodeURIComponent(key);
        return `${encodedKey}=${encodeURIComponent(typeof value === 'number' ? value : `${value}`)}`;
    }

    protected addQueryParam(query: QueryParamsType, key: string) {
        return this.encodeQueryParam(key, query[key]);
    }

    protected addArrayQueryParam(query: QueryParamsType, key: string) {
        const value = query[key];
        return value.map((v: any) => this.encodeQueryParam(key, v)).join('&');
    }

    protected toQueryString(rawQuery?: QueryParamsType): string {
        const query = rawQuery || {};
        const keys = Object.keys(query).filter((key) => 'undefined' !== typeof query[key]);
        return keys
            .map((key) =>
                Array.isArray(query[key]) ? this.addArrayQueryParam(query, key) : this.addQueryParam(query, key),
            )
            .join('&');
    }

    protected addQueryParams(rawQuery?: QueryParamsType): string {
        const queryString = this.toQueryString(rawQuery);
        return queryString ? `?${queryString}` : '';
    }

    private contentFormatters: Record<ContentType, (input: any) => any> = {
        [ContentType.Json]: (input: any) =>
            input !== null && (typeof input === 'object' || typeof input === 'string') ? JSON.stringify(input) : input,
        [ContentType.JsonApi]: (input: any) =>
            input !== null && (typeof input === 'object' || typeof input === 'string') ? JSON.stringify(input) : input,
        [ContentType.Text]: (input: any) =>
            input !== null && typeof input !== 'string' ? JSON.stringify(input) : input,
        [ContentType.FormData]: (input: any) =>
            Object.keys(input || {}).reduce((formData, key) => {
                const property = input[key];
                formData.append(
                    key,
                    property instanceof Blob
                        ? property
                        : typeof property === 'object' && property !== null
                          ? JSON.stringify(property)
                          : `${property}`,
                );
                return formData;
            }, new FormData()),
        [ContentType.UrlEncoded]: (input: any) => this.toQueryString(input),
    };

    protected mergeRequestParams(params1: RequestParams, params2?: RequestParams): RequestParams {
        return {
            ...this.baseApiParams,
            ...params1,
            ...(params2 || {}),
            headers: {
                ...(this.baseApiParams.headers || {}),
                ...(params1.headers || {}),
                ...((params2 && params2.headers) || {}),
            },
        };
    }

    protected createAbortSignal = (cancelToken: CancelToken): AbortSignal | undefined => {
        if (this.abortControllers.has(cancelToken)) {
            const abortController = this.abortControllers.get(cancelToken);
            if (abortController) {
                return abortController.signal;
            }
            return void 0;
        }

        const abortController = new AbortController();
        this.abortControllers.set(cancelToken, abortController);
        return abortController.signal;
    };

    public abortRequest = (cancelToken: CancelToken) => {
        const abortController = this.abortControllers.get(cancelToken);

        if (abortController) {
            abortController.abort();
            this.abortControllers.delete(cancelToken);
        }
    };

    public request = async <T = any, E = any>({
        body,
        secure,
        path,
        type,
        query,
        format,
        baseUrl,
        cancelToken,
        ...params
    }: FullRequestParams): Promise<HttpResponse<T, E>> => {
        const secureParams =
            ((typeof secure === 'boolean' ? secure : this.baseApiParams.secure) &&
                this.securityWorker &&
                (await this.securityWorker(this.securityData))) ||
            {};
        const requestParams = this.mergeRequestParams(params, secureParams);
        const queryString = query && this.toQueryString(query);
        const payloadFormatter = this.contentFormatters[type || ContentType.Json];
        const responseFormat = format || requestParams.format;

        return this.customFetch(`${baseUrl || this.baseUrl || ''}${path}${queryString ? `?${queryString}` : ''}`, {
            ...requestParams,
            headers: {
                ...(requestParams.headers || {}),
                ...(type && type !== ContentType.FormData ? { 'Content-Type': type } : {}),
            },
            signal: (cancelToken ? this.createAbortSignal(cancelToken) : requestParams.signal) || null,
            body: typeof body === 'undefined' || body === null ? null : payloadFormatter(body),
        }).then(async (response) => {
            const r = response.clone() as HttpResponse<T, E>;
            r.data = null as unknown as T;
            r.error = null as unknown as E;

            const data = !responseFormat
                ? r
                : await response[responseFormat]()
                      .then((data) => {
                          if (r.ok) {
                              r.data = data;
                          } else {
                              r.error = data;
                          }
                          return r;
                      })
                      .catch((e) => {
                          r.error = e;
                          return r;
                      });

            if (cancelToken) {
                this.abortControllers.delete(cancelToken);
            }

            if (!response.ok) throw data;
            return data;
        });
    };
}

/**
 * @title Content Differences Service API
 * @version 1.0.0
 * @baseUrl http://localhost:3000
 *
 * API documentation for Content Differences Service
 */
export class Api<SecurityDataType extends unknown> extends HttpClient<SecurityDataType> {
    v1 = {
        /**
         * No description
         *
         * @tags Paths
         * @name PathsCreate
         * @summary Обновить список путей для определенного типа
         * @request POST:/v1/paths
         */
        pathsCreate: (data: PathsRequest, params: RequestParams = {}) =>
            this.request<void, void>({
                path: `/v1/paths`,
                method: 'POST',
                body: data,
                type: ContentType.Json,
                ...params,
            }),

        /**
         * No description
         *
         * @tags Props
         * @name PropsCreate
         * @summary Обновить или создать запись о свойствах контента
         * @request POST:/v1/props
         */
        propsCreate: (data: PropsType, params: RequestParams = {}) =>
            this.request<void, void>({
                path: `/v1/props`,
                method: 'POST',
                body: data,
                type: ContentType.Json,
                ...params,
            }),

        /**
         * No description
         *
         * @tags Props
         * @name PropsList
         * @summary Получить все записи для данного сервиса
         * @request GET:/v1/props
         */
        propsList: (params: RequestParams = {}) =>
            this.request<PropsType[], any>({
                path: `/v1/props`,
                method: 'GET',
                format: 'json',
                ...params,
            }),

        /**
         * No description
         *
         * @tags Props
         * @name PropsInfoList
         * @summary Получить информацию о времени создания и обновления записи
         * @request GET:/v1/props/info
         */
        propsInfoList: (
            query: {
                /** Тип контента */
                type: string;
                /** Идентификатор контента */
                id: string;
            },
            params: RequestParams = {},
        ) =>
            this.request<
                {
                    /**
                     * Время последнего обновления
                     * @format date-time
                     */
                    updatedAt?: string;
                    /**
                     * Время создания
                     * @format date-time
                     */
                    createdAt?: string;
                    /** Порядковый номер записи для данного типа контента в рамках сервиса */
                    sequenceNumber?: number;
                },
                void
            >({
                path: `/v1/props/info`,
                method: 'GET',
                query: query,
                format: 'json',
                ...params,
            }),

        /**
         * No description
         *
         * @tags Props
         * @name PropsFullInfoList
         * @summary Получить полную информацию о записи включая текущее и предыдущее состояние данных
         * @request GET:/v1/props/{serviceCode}/{externalType}/{sequenceNumber}/full-info
         */
        propsFullInfoList: (
            serviceCode: string,
            externalType: string,
            sequenceNumber: number,
            params: RequestParams = {},
        ) =>
            this.request<
                {
                    /** ID PropsLog */
                    id?: number;
                    /** Тип контента */
                    type?: string;
                    /** Идентификатор контента */
                    slug?: string;
                    /**
                     * Время последнего обновления
                     * @format date-time
                     */
                    updatedAt?: string;
                    /**
                     * Время создания
                     * @format date-time
                     */
                    createdAt?: string;
                    /** Порядковый номер записи для данного типа контента в рамках сервиса */
                    sequenceNumber?: number;
                    /** Текущее состояние данных */
                    currentData?: object;
                    /** Предыдущее состояние данных */
                    previousData?: object;
                    /** Информация о версиях */
                    versions?: {
                        /** Количество версий */
                        count?: number;
                        /** Минимальная версия */
                        min?: number;
                        /** Максимальная версия */
                        max?: number;
                    };
                },
                void
            >({
                path: `/v1/props/${serviceCode}/${externalType}/${sequenceNumber}/full-info`,
                method: 'GET',
                format: 'json',
                ...params,
            }),

        /**
         * No description
         *
         * @tags Props
         * @name PropsNotFoundCreate
         * @summary Пометить контент как ненайденный по пути
         * @request POST:/v1/props/not-found
         */
        propsNotFoundCreate: (
            data: {
                /** Путь к контенту (externalPath) */
                path: string;
                /** Версия приложения */
                version?: string;
                /** Версия сборки приложения */
                appBuild?: string;
                /** Среда выполнения */
                environment?: string;
            },
            params: RequestParams = {},
        ) =>
            this.request<void, void>({
                path: `/v1/props/not-found`,
                method: 'POST',
                body: data,
                type: ContentType.Json,
                ...params,
            }),

        /**
         * No description
         *
         * @tags Versions
         * @name VersionsDetail
         * @summary Получить версию контента по внешнему типу, номеру последовательности и номеру версии
         * @request GET:/v1/versions/{serviceId}/{externalType}/{sequenceNumber}/{versionNumber}
         */
        versionsDetail: (
            serviceId: string,
            externalType: string,
            sequenceNumber: number,
            versionNumber: number,
            params: RequestParams = {},
        ) =>
            this.request<
                {
                    /** ID версии */
                    id?: number;
                    /** Номер версии */
                    versionNumber?: number;
                    /**
                     * Время создания версии
                     * @format date-time
                     */
                    createdAt?: string;
                    /** Данные версии */
                    data?: object;
                    /** Версия приложения */
                    appVersion?: string;
                    /** Версия сборки приложения */
                    appBuild?: string;
                    /** URL скриншота */
                    screenshotUrl?: string;
                    /** URL скриншота диффа */
                    diffScreenshotUrl?: string;
                    propsLog?: {
                        /** ID записи PropsLog */
                        id?: number;
                        /** Внешний тип контента */
                        externalType?: string;
                        /** Внешний ID контента */
                        externalId?: string;
                        /** Номер последовательности */
                        sequenceNumber?: number;
                        /**
                         * Время создания записи PropsLog
                         * @format date-time
                         */
                        createdAt?: string;
                    };
                    previous?: {
                        /** ID предыдущей версии */
                        id?: number;
                        /** Данные предыдущей версии */
                        data?: object;
                        /**
                         * Время создания предыдущей версии
                         * @format date-time
                         */
                        createdAt?: string;
                        /** URL скриншота предыдущей версии */
                        screenshotUrl?: string;
                        /** URL скриншота диффа предыдущей версии */
                        diffScreenshotUrl?: string;
                        /** Версия приложения предыдущей версии */
                        appVersion?: string;
                        /** Версия сборки предыдущей версии */
                        appBuild?: string;
                        /**
                         * Время последней ревалидации предыдущей версии
                         * @format date-time
                         */
                        lastRevalidateAt?: string;
                        /** Номер версии предыдущей версии */
                        versionNumber?: number;
                    } | null;
                },
                void
            >({
                path: `/v1/versions/${serviceId}/${externalType}/${sequenceNumber}/${versionNumber}`,
                method: 'GET',
                format: 'json',
                ...params,
            }),
    };
    services = {
        /**
         * No description
         *
         * @tags Services
         * @name ServicesCreate
         * @summary Создать новый сервис
         * @request POST:/services
         */
        servicesCreate: (data: CreateServiceRequest, params: RequestParams = {}) =>
            this.request<
                {
                    /** @example "ok" */
                    status?: string;
                    /** Код сервиса */
                    code?: string;
                },
                void
            >({
                path: `/services`,
                method: 'POST',
                body: data,
                type: ContentType.Json,
                format: 'json',
                ...params,
            }),

        /**
         * No description
         *
         * @tags Services
         * @name EnvironmentUpdate
         * @summary Обновить или создать окружение для сервиса
         * @request PUT:/services/{serviceId}/environment/{environmentName}
         */
        environmentUpdate: (
            serviceId: string,
            environmentName: string,
            data: CreateEnvironment,
            params: RequestParams = {},
        ) =>
            this.request<void, void>({
                path: `/services/${serviceId}/environment/${environmentName}`,
                method: 'PUT',
                body: data,
                type: ContentType.Json,
                ...params,
            }),

        /**
         * No description
         *
         * @tags Services
         * @name EnvironmentQaUsersCreate
         * @summary Добавить QA пользователя в окружение
         * @request POST:/services/{serviceId}/environment/{environmentName}/qa-users
         */
        environmentQaUsersCreate: (
            serviceId: string,
            environmentName: string,
            data: MattermostUser,
            params: RequestParams = {},
        ) =>
            this.request<void, void>({
                path: `/services/${serviceId}/environment/${environmentName}/qa-users`,
                method: 'POST',
                body: data,
                type: ContentType.Json,
                ...params,
            }),

        /**
         * No description
         *
         * @tags Services
         * @name EnvironmentQaUsersDelete
         * @summary Удалить QA пользователя из окружения
         * @request DELETE:/services/{serviceId}/environment/{environmentName}/qa-users/{username}
         */
        environmentQaUsersDelete: (
            serviceId: string,
            environmentName: string,
            username: string,
            params: RequestParams = {},
        ) =>
            this.request<void, void>({
                path: `/services/${serviceId}/environment/${environmentName}/qa-users/${username}`,
                method: 'DELETE',
                ...params,
            }),

        /**
         * No description
         *
         * @tags Services
         * @name ServicesDetail
         * @summary Получить информацию о сервисе
         * @request GET:/services/{serviceId}
         */
        servicesDetail: (serviceId: string, params: RequestParams = {}) =>
            this.request<
                {
                    name?: string;
                    environments?: {
                        name?: string;
                        qaUsers?: {
                            username?: string;
                        }[];
                    }[];
                },
                void
            >({
                path: `/services/${serviceId}`,
                method: 'GET',
                format: 'json',
                ...params,
            }),
    };
}
