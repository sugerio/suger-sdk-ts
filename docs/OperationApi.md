# .OperationApi

All URIs are relative to *https://api.suger.cloud*

Method | HTTP request | Description
------------- | ------------- | -------------
[**getOperationV2**](OperationApi.md#getOperationV2) | **GET** /org/{orgId}/v2/operation/{operationId} | get operation details
[**listOperationHistoryV2**](OperationApi.md#listOperationHistoryV2) | **GET** /org/{orgId}/v2/operation/{operationId}/history | get operation history events
[**listOperationsV2**](OperationApi.md#listOperationsV2) | **POST** /org/{orgId}/v2/operation/list | list operations with filters


# **getOperationV2**
> Operation getOperationV2()

Get the details of a Temporal workflow operation by operation ID. Optionally include child workflow data.

### Example


```typescript
import { createConfiguration, OperationApi } from '';
import type { OperationApiGetOperationV2Request } from '';

const configuration = createConfiguration();
const apiInstance = new OperationApi(configuration);

const request: OperationApiGetOperationV2Request = {
    // Organization ID
  orgId: "orgId_example",
    // Temporal Workflow ID
  operationId: "operationId_example",
    // Temporal run ID of the workflow (optional)
  runId: "runId_example",
    // Include data aggregated from all child workflows (1 level), default false (optional)
  hasChildren: true,
    // Return the failure reason of a Failed, Terminated, TimedOut or Canceled operation in message, default false (optional)
  includeErrorDetails: true,
};

const data = await apiInstance.getOperationV2(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **operationId** | [**string**] | Temporal Workflow ID | defaults to undefined
 **runId** | [**string**] | Temporal run ID of the workflow | (optional) defaults to undefined
 **hasChildren** | [**boolean**] | Include data aggregated from all child workflows (1 level), default false | (optional) defaults to undefined
 **includeErrorDetails** | [**boolean**] | Return the failure reason of a Failed, Terminated, TimedOut or Canceled operation in message, default false | (optional) defaults to undefined


### Return type

**Operation**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listOperationHistoryV2**
> OperationEventsResponse listOperationHistoryV2()

Get the history events for a Temporal workflow operation by operation ID.

### Example


```typescript
import { createConfiguration, OperationApi } from '';
import type { OperationApiListOperationHistoryV2Request } from '';

const configuration = createConfiguration();
const apiInstance = new OperationApi(configuration);

const request: OperationApiListOperationHistoryV2Request = {
    // Organization ID
  orgId: "orgId_example",
    // Temporal Workflow ID
  operationId: "operationId_example",
};

const data = await apiInstance.listOperationHistoryV2(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **operationId** | [**string**] | Temporal Workflow ID | defaults to undefined


### Return type

**OperationEventsResponse**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listOperationsV2**
> ListOperationsResponse listOperationsV2(request)

List or search workflow operations with filter expressions.

### Example


```typescript
import { createConfiguration, OperationApi } from '';
import type { OperationApiListOperationsV2Request } from '';

const configuration = createConfiguration();
const apiInstance = new OperationApi(configuration);

const request: OperationApiListOperationsV2Request = {
    // Organization ID
  orgId: "orgId_example",
    // Supports logical operators (and/or) and comparison operators (=, !=, in, not_in).
  request: {
    filter: ,
    limit: 1,
    offsetToken: "offsetToken_example",
  },
};

const data = await apiInstance.listOperationsV2(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **request** | **ListOperationsV2Request**| Supports logical operators (and/or) and comparison operators (&#x3D;, !&#x3D;, in, not_in). |
 **orgId** | [**string**] | Organization ID | defaults to undefined


### Return type

**ListOperationsResponse**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


