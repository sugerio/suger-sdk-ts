# .VendorApi

All URIs are relative to *https://api.suger.cloud*

Method | HTTP request | Description
------------- | ------------- | -------------
[**getVendorProduct**](VendorApi.md#getVendorProduct) | **GET** /org/{orgId}/vendor/{vendorId}/product/{productId} | get vendor product
[**listVendorProducts**](VendorApi.md#listVendorProducts) | **GET** /org/{orgId}/vendor/{vendorId}/product | list vendor products


# **getVendorProduct**
> GithubComSugerioMarketplaceServicePkgOrmMarketplaceListing getVendorProduct()

Get a specific marketplace listing/product for a vendor by its internal UUID. Returns the marketplace listing if it belongs to the specified vendor.

### Example


```typescript
import { createConfiguration, VendorApi } from '';
import type { VendorApiGetVendorProductRequest } from '';

const configuration = createConfiguration();
const apiInstance = new VendorApi(configuration);

const request: VendorApiGetVendorProductRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Vendor ID (Company ID where is_vendor=true)
  vendorId: "vendorId_example",
    // Product ID (MarketplaceListing internal UUID)
  productId: "productId_example",
};

const data = await apiInstance.getVendorProduct(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **vendorId** | [**string**] | Vendor ID (Company ID where is_vendor&#x3D;true) | defaults to undefined
 **productId** | [**string**] | Product ID (MarketplaceListing internal UUID) | defaults to undefined


### Return type

**GithubComSugerioMarketplaceServicePkgOrmMarketplaceListing**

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
**404** | Product not found or does not belong to vendor |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listVendorProducts**
> GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmMarketplaceListing listVendorProducts()

List marketplace listings/products for a specific vendor with pagination and filtering. Returns marketplace listings linked to the vendor via company_id.

### Example


```typescript
import { createConfiguration, VendorApi } from '';
import type { VendorApiListVendorProductsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new VendorApi(configuration);

const request: VendorApiListVendorProductsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Vendor ID (Company ID where is_vendor=true)
  vendorId: "vendorId_example",
    // Number of items per page (default 20, max 1000) (optional)
  pageSize: 1,
    // Page number (default 1) (optional)
  pageNumber: 1,
    // LISP-style filter expression (e.g., \'(ilike name \\ (optional)
  q: "q_example",
    // Sort fields: \'field:asc,field2:desc\' or \'-field,field2\' format (e.g., \'name:asc\' or \'-name\') (optional)
  s: "s_example",
};

const data = await apiInstance.listVendorProducts(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **vendorId** | [**string**] | Vendor ID (Company ID where is_vendor&#x3D;true) | defaults to undefined
 **pageSize** | [**number**] | Number of items per page (default 20, max 1000) | (optional) defaults to undefined
 **pageNumber** | [**number**] | Page number (default 1) | (optional) defaults to undefined
 **q** | [**string**] | LISP-style filter expression (e.g., \&#39;(ilike name \\ | (optional) defaults to undefined
 **s** | [**string**] | Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;name:asc\&#39; or \&#39;-name\&#39;) | (optional) defaults to undefined


### Return type

**GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmMarketplaceListing**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Paginated list of vendor products |  -  |
**400** | Bad request error |  -  |
**404** | Vendor not found |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


