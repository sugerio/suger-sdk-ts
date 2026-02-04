# .AuditingApi

All URIs are relative to *https://api.suger.cloud*

Method | HTTP request | Description
------------- | ------------- | -------------
[**queryAuditingEvents**](AuditingApi.md#queryAuditingEvents) | **GET** /org/{orgId}/auditingEvent/query | query auditing events


# **queryAuditingEvents**
> GithubComSugerioMarketplaceServicePkgCrudListBaseResponseAuditingEvent queryAuditingEvents()

Query auditing events with advanced filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.

### Example


```typescript
import { createConfiguration, AuditingApi } from '';
import type { AuditingApiQueryAuditingEventsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new AuditingApi(configuration);

const request: AuditingApiQueryAuditingEventsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Number of items per page (default: 20, max: 1000) (optional)
  pageSize: 1,
    // Page number (default: 1) (optional)
  pageNumber: 1,
    // LISP-style filter expression (e.g., \'(= event_type \\ (optional)
  q: "q_example",
    // Sort fields: \'field:asc,field2:desc\' or \'-field,field2\' format (e.g., \'creation_time:desc,event_type:asc\' or \'-creation_time,event_type\') (optional)
  s: "s_example",
};

const data = await apiInstance.queryAuditingEvents(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **pageSize** | [**number**] | Number of items per page (default: 20, max: 1000) | (optional) defaults to undefined
 **pageNumber** | [**number**] | Page number (default: 1) | (optional) defaults to undefined
 **q** | [**string**] | LISP-style filter expression (e.g., \&#39;(&#x3D; event_type \\ | (optional) defaults to undefined
 **s** | [**string**] | Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,event_type:asc\&#39; or \&#39;-creation_time,event_type\&#39;) | (optional) defaults to undefined


### Return type

**GithubComSugerioMarketplaceServicePkgCrudListBaseResponseAuditingEvent**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Paginated list of auditing events |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


