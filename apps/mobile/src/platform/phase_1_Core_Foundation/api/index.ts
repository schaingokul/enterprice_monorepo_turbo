export * from './contracts';

export * from './http/FetchHttpClient';

export * from './interceptors/AuthenticationInterceptor';
export * from './interceptors/RequestIdInterceptor';
export * from './interceptors/CommonHeadersInterceptor';
export * from './interceptors/LoggingInterceptor';

export * from './retry/DefaultRetryPolicy';
export * from './retry/NoRetryPolicy';
export * from './retry/NetworkRetryPolicy';

export * from './network/DefaultNetworkMonitor';

export * from './ApiClient';




// const httpClient = new FetchHttpClient({
//   baseUrl: 'https://api.example.com',
//   defaultTimeout: 30000,
// });

// const apiClient = new ApiClient({
//   httpClient,

//   retryPolicy: new DefaultRetryPolicy(),

//   networkMonitor,

//   requestInterceptors: [
//     authenticationInterceptor,
//     requestIdInterceptor,
//     commonHeadersInterceptor,
//     loggingInterceptor,
//   ],

//   responseInterceptors: [],
// });


// export class CustomerApi {
//   constructor(
//     private readonly apiClient: ApiClient,
//   ) {}

//   async getCustomer(id: number) {
//     return this.apiClient.get(
//       `/customers/${id}`,
//     );
//   }
// }

// export class EmployeeApi {
//   constructor(
//     private readonly apiClient: ApiClient,
//   ) {}

//   async getEmployee(id: number) {
//     return this.apiClient.get(
//       `/employees/${id}`,
//     );
//   }
// }