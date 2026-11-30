
// import Reactotron from 'reactotron-react-js';

// export async function debugApiCall<T>(
//   url: string,
//   init?: RequestInit,
// ): Promise<T> {
//   const startedAt = Date.now();

//   try {
//     const response = await fetch(url, init);
//     const body = await response.clone().text();

//     Reactotron.display({
//       name: 'API RESPONSE',
//       preview: `${init?.method ?? 'GET'} ${url} - ${response.status}`,
//       value: {
//         url,
//         method: init?.method ?? 'GET',
//         status: response.status,
//         durationMs: Date.now() - startedAt,
//         response: body,
//       },
//     });

//     if (!response.ok) {
//       throw new Error(`API request failed: ${response.status}`);
//     }

//     return (await response.json()) as T;
//   } catch (error) {
//     Reactotron.display({
//       name: 'API ERROR',
//       preview: `${init?.method ?? 'GET'} ${url}`,
//       value: {
//         url,
//         error: String(error),
//       },
//     });

//     throw error;
//   }
// }
