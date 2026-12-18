# .IntegrationApi

All URIs are relative to *https://api.suger.cloud*

Method | HTTP request | Description
------------- | ------------- | -------------
[**getEnrichmentProgress**](IntegrationApi.md#getEnrichmentProgress) | **GET** /org/{orgId}/integration/{partner}/{service}/enrichment/progress | Get CRM enrichment progress
[**validateEnrichmentQuery**](IntegrationApi.md#validateEnrichmentQuery) | **POST** /org/{orgId}/integration/{partner}/{service}/enrichment/validate-query | Validate CRM enrichment query


# **getEnrichmentProgress**
> HandlerGetEnrichmentProgressResponse getEnrichmentProgress()

Returns progress details (processed / total / failed counts) for a CRM enrichment run scoped to the given record type.

### Example


```typescript
import { createConfiguration, IntegrationApi } from '';
import type { IntegrationApiGetEnrichmentProgressRequest } from '';

const configuration = createConfiguration();
const apiInstance = new IntegrationApi(configuration);

const request: IntegrationApiGetEnrichmentProgressRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Partner (SALESFORCE or HUBSPOT)
  partner: "partner_example",
    // Service (CRM)
  service: "service_example",
    // CRM record type (e.g. Opportunity, Account)
  recordType: "recordType_example",
};

const data = await apiInstance.getEnrichmentProgress(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **partner** | [**string**] | Partner (SALESFORCE or HUBSPOT) | defaults to undefined
 **service** | [**string**] | Service (CRM) | defaults to undefined
 **recordType** | [**string**] | CRM record type (e.g. Opportunity, Account) | defaults to undefined


### Return type

**HandlerGetEnrichmentProgressResponse**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Success |  -  |
**400** | Bad request |  -  |
**404** | Integration not found |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **validateEnrichmentQuery**
> HandlerValidateQueryResponse validateEnrichmentQuery(request)

Validates a SOQL (Salesforce) or Search API (HubSpot) query by executing it and returning the matched record count.

### Example


```typescript
import { createConfiguration, IntegrationApi } from '';
import type { IntegrationApiValidateEnrichmentQueryRequest } from '';

const configuration = createConfiguration();
const apiInstance = new IntegrationApi(configuration);

const request: IntegrationApiValidateEnrichmentQueryRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Partner (SALESFORCE or HUBSPOT)
  partner: "partner_example",
    // Service (CRM)
  service: "service_example",
    // Query validation request
  request: {
    recordQuery: "recordQuery_example",
    recordType: "recordType_example",
  },
};

const data = await apiInstance.validateEnrichmentQuery(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **request** | **HandlerValidateQueryRequest**| Query validation request |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **partner** | [**string**] | Partner (SALESFORCE or HUBSPOT) | defaults to undefined
 **service** | [**string**] | Service (CRM) | defaults to undefined


### Return type

**HandlerValidateQueryResponse**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Success |  -  |
**400** | Bad request |  -  |
**404** | Integration not found |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


