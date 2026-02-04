# .SearchApi

All URIs are relative to *https://api.suger.cloud*

Method | HTTP request | Description
------------- | ------------- | -------------
[**listSearchableObjects**](SearchApi.md#listSearchableObjects) | **GET** /org/{orgId}/search | Global search


# **listSearchableObjects**
> SearchResponse listSearchableObjects()

Search across products, offers, etc. using fuzzy name + full-text match.

### Example


```typescript
import { createConfiguration, SearchApi } from '';
import type { SearchApiListSearchableObjectsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new SearchApi(configuration);

const request: SearchApiListSearchableObjectsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Search query
  q: "q_example",
    // Comma-separated object types (e.g. product,offer) (optional)
  types: "types_example",
    // Page size (default 20) (optional)
  limit: 1,
    // Cursor (offset:query base64 encoded) (optional)
  cursor: "cursor_example",
};

const data = await apiInstance.listSearchableObjects(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **q** | [**string**] | Search query | defaults to undefined
 **types** | [**string**] | Comma-separated object types (e.g. product,offer) | (optional) defaults to undefined
 **limit** | [**number**] | Page size (default 20) | (optional) defaults to undefined
 **cursor** | [**string**] | Cursor (offset:query base64 encoded) | (optional) defaults to undefined


### Return type

**SearchResponse**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Search response with items and nextCursor |  -  |
**400** | Bad request error |  -  |
**500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


