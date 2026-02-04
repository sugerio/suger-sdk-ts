# .CatalogApi

All URIs are relative to *https://api.suger.cloud*

Method | HTTP request | Description
------------- | ------------- | -------------
[**getVendorDetails**](CatalogApi.md#getVendorDetails) | **GET** /org/{orgId}/catalog/vendor/{vendorId} | get vendor details
[**listVendors**](CatalogApi.md#listVendors) | **GET** /org/{orgId}/catalog/vendor | list vendors


# **getVendorDetails**
> GithubComSugerioMarketplaceServicePkgOrmGlobalCompany getVendorDetails()

Get detailed information about a specific vendor by ID.

### Example


```typescript
import { createConfiguration, CatalogApi } from '';
import type { CatalogApiGetVendorDetailsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new CatalogApi(configuration);

const request: CatalogApiGetVendorDetailsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Vendor ID
  vendorId: "vendorId_example",
};

const data = await apiInstance.getVendorDetails(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **vendorId** | [**string**] | Vendor ID | defaults to undefined


### Return type

**GithubComSugerioMarketplaceServicePkgOrmGlobalCompany**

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
**404** | Vendor not found |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listVendors**
> GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmGlobalCompany listVendors()

List vendors with advanced filtering, sorting, and pagination using CRUD query language. Returns vendors that have is_vendor=true. Supports complex filters, sorting by multiple fields, and pagination.

### Example


```typescript
import { createConfiguration, CatalogApi } from '';
import type { CatalogApiListVendorsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new CatalogApi(configuration);

const request: CatalogApiListVendorsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Number of items per page (default 20, max 1000) (optional)
  pageSize: 1,
    // Page number (default 1) (optional)
  pageNumber: 1,
    // LISP-style filter expression (e.g., \'(and (= is_vendor true) (ilike name \\ (optional)
  q: "q_example",
    // Sort fields: \'field:asc,field2:desc\' or \'-field,field2\' format (e.g., \'name:asc\' or \'-name\') (optional)
  s: "s_example",
};

const data = await apiInstance.listVendors(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **pageSize** | [**number**] | Number of items per page (default 20, max 1000) | (optional) defaults to undefined
 **pageNumber** | [**number**] | Page number (default 1) | (optional) defaults to undefined
 **q** | [**string**] | LISP-style filter expression (e.g., \&#39;(and (&#x3D; is_vendor true) (ilike name \\ | (optional) defaults to undefined
 **s** | [**string**] | Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;name:asc\&#39; or \&#39;-name\&#39;) | (optional) defaults to undefined


### Return type

**GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmGlobalCompany**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Paginated list of vendors |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


