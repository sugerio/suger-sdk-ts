# .QuotaApi

All URIs are relative to *https://api.suger.cloud*

Method | HTTP request | Description
------------- | ------------- | -------------
[**orgOrgIdQuotaGet**](QuotaApi.md#orgOrgIdQuotaGet) | **GET** /org/{orgId}/quota | List organization quotas


# **orgOrgIdQuotaGet**
> Array<any> orgOrgIdQuotaGet()

Retrieves all service quotas for a specific organization. Creates missing quotas if any are not found.

### Example


```typescript
import { createConfiguration, QuotaApi } from '';
import type { QuotaApiOrgOrgIdQuotaGetRequest } from '';

const configuration = createConfiguration();
const apiInstance = new QuotaApi(configuration);

const request: QuotaApiOrgOrgIdQuotaGetRequest = {
    // Organization ID
  orgId: "orgId_example",
};

const data = await apiInstance.orgOrgIdQuotaGet(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined


### Return type

**Array<any>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | List of organization quotas |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


