
import { DependencyKey } from '../../dependency';
import { ApiClient } from '../ApiClient';
import { HttpClient, NetworkMonitor, RetryPolicy } from '../contracts';


export const ApiDependencyKey = {
  ApiClient: Symbol('ApiClient') as DependencyKey<ApiClient>,

  HttpClient: Symbol('HttpClient') as DependencyKey<HttpClient>,

  RetryPolicy: Symbol('RetryPolicy') as DependencyKey<RetryPolicy>,

  NetworkMonitor: Symbol('NetworkMonitor') as DependencyKey<NetworkMonitor>,
};