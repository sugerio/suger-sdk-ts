# .CosellApi

All URIs are relative to *https://api.suger.cloud*

Method | HTTP request | Description
------------- | ------------- | -------------
[**orgOrgIdCosellPartnerAWSSearchPartnerPost**](CosellApi.md#orgOrgIdCosellPartnerAWSSearchPartnerPost) | **POST** /org/{orgId}/cosell/partner/AWS/searchPartner | Search partner connections


# **orgOrgIdCosellPartnerAWSSearchPartnerPost**
> Array<GithubComSugerioMarketplaceServicePkgStructsPartnerConnectionSearchResult> orgOrgIdCosellPartnerAWSSearchPartnerPost()

Search for connected partners by name for AWS co-sell

### Example


```typescript
import { createConfiguration, CosellApi } from '';
import type { CosellApiOrgOrgIdCosellPartnerAWSSearchPartnerPostRequest } from '';

const configuration = createConfiguration();
const apiInstance = new CosellApi(configuration);

const request: CosellApiOrgOrgIdCosellPartnerAWSSearchPartnerPostRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Search query (partner name)
  query: "query_example",
    // Maximum results (default 20, max 100) (optional)
  limit: 1,
};

const data = await apiInstance.orgOrgIdCosellPartnerAWSSearchPartnerPost(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **query** | [**string**] | Search query (partner name) | defaults to undefined
 **limit** | [**number**] | Maximum results (default 20, max 100) | (optional) defaults to undefined


### Return type

**Array<GithubComSugerioMarketplaceServicePkgStructsPartnerConnectionSearchResult>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


