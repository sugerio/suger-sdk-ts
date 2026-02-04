# .AIUsageApi

All URIs are relative to *https://api.suger.cloud*

Method | HTTP request | Description
------------- | ------------- | -------------
[**getAIUsage**](AIUsageApi.md#getAIUsage) | **GET** /org/{orgId}/ai-usage | Get AI usage data


# **getAIUsage**
> ServiceMarketplaceServiceApiGetAIUsageResponse getAIUsage()

Returns AI token usage records for the specified time range (max 90 days). Records are hourly aggregates that can be further grouped by the client. Supports pagination via limit and offset parameters.

### Example


```typescript
import { createConfiguration, AIUsageApi } from '';
import type { AIUsageApiGetAIUsageRequest } from '';

const configuration = createConfiguration();
const apiInstance = new AIUsageApi(configuration);

const request: AIUsageApiGetAIUsageRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Start time (RFC3339 format)
  startTime: "startTime_example",
    // End time (RFC3339 format)
  endTime: "endTime_example",
    // Maximum number of records to return (default: 1000, max: 10000) (optional)
  limit: 1,
    // Number of records to skip for pagination (default: 0) (optional)
  offset: 1,
};

const data = await apiInstance.getAIUsage(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **startTime** | [**string**] | Start time (RFC3339 format) | defaults to undefined
 **endTime** | [**string**] | End time (RFC3339 format) | defaults to undefined
 **limit** | [**number**] | Maximum number of records to return (default: 1000, max: 10000) | (optional) defaults to undefined
 **offset** | [**number**] | Number of records to skip for pagination (default: 0) | (optional) defaults to undefined


### Return type

**ServiceMarketplaceServiceApiGetAIUsageResponse**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | AI usage records with pagination info |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


