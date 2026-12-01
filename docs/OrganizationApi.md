# .OrganizationApi

All URIs are relative to *https://api.suger.cloud*

Method | HTTP request | Description
------------- | ------------- | -------------
[**getOnboardingStatus**](OrganizationApi.md#getOnboardingStatus) | **GET** /org/{orgId}/onboarding/status | Get the organization\&#39;s Get Started onboarding status.
[**getOrganizationLicensesAndServices**](OrganizationApi.md#getOrganizationLicensesAndServices) | **GET** /org/{orgId}/services-and-quotas | Get the current organization\&#39;s services and quotas
[**listOrganizations**](OrganizationApi.md#listOrganizations) | **GET** /org | List organizations the current user or API client belongs to
[**listUsersByOrganization**](OrganizationApi.md#listUsersByOrganization) | **GET** /org/{orgId}/user | List users by organization
[**updateOnboardingInfo**](OrganizationApi.md#updateOnboardingInfo) | **PATCH** /org/{orgId}/onboarding/info | Update the organization\&#39;s onboarding intent (skip/dismiss).


# **getOnboardingStatus**
> OnboardingStatus getOnboardingStatus()

Returns the six-step Get Started checklist state (account, marketplace, crm, notification, readiness, goLive), derived live from the organization\'s actual configuration, plus per-check readiness detail with actionable reasons. Read-only. Use it to answer which onboarding step is incomplete and why. Distinct from VerifyIntegration, which actively re-verifies a single integration\'s credentials. Available for seller organizations; buyer, reseller and partner organizations receive 404.

### Example


```typescript
import { createConfiguration, OrganizationApi } from '';
import type { OrganizationApiGetOnboardingStatusRequest } from '';

const configuration = createConfiguration();
const apiInstance = new OrganizationApi(configuration);

const request: OrganizationApiGetOnboardingStatusRequest = {
    // Organization ID
  orgId: "orgId_example",
};

const data = await apiInstance.getOnboardingStatus(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined


### Return type

**OnboardingStatus**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Success |  -  |
**404** | Organization not found, or not a seller organization |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **getOrganizationLicensesAndServices**
> GetOrganizationLicensesAndServicesResponse getOrganizationLicensesAndServices()

Customer-facing read endpoint returning the requesting organization\'s services snapshot — every catalog service with availability, enablement, the current-period quota usage, remaining/overage minutes, and the full Professional Services quota-period list. Access is gated by org-membership auth: the caller must be a member of {orgId}, and the endpoint returns data only for the caller\'s own organization.

### Example


```typescript
import { createConfiguration, OrganizationApi } from '';
import type { OrganizationApiGetOrganizationLicensesAndServicesRequest } from '';

const configuration = createConfiguration();
const apiInstance = new OrganizationApi(configuration);

const request: OrganizationApiGetOrganizationLicensesAndServicesRequest = {
    // Organization ID
  orgId: "orgId_example",
};

const data = await apiInstance.getOrganizationLicensesAndServices(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined


### Return type

**GetOrganizationLicensesAndServicesResponse**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Success |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listOrganizations**
> Array<ListOrganizationsByUserRow> listOrganizations()

List all organizations (also known as accounts or tenants) that the authenticated caller has access to. Returns organization details including name, status, cloud marketplace partners, and settings. Use this to discover which organizations you can operate on before calling org-scoped APIs like ListProducts, ListOffers, or ListEntitlements. The caller can be a user (returns orgs the user is a member of) or an API client (returns orgs the API client is authorized for).

### Example


```typescript
import { createConfiguration, OrganizationApi } from '';

const configuration = createConfiguration();
const apiInstance = new OrganizationApi(configuration);

const request = {};

const data = await apiInstance.listOrganizations(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters
This endpoint does not need any parameter.


### Return type

**Array<ListOrganizationsByUserRow>**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Success |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listUsersByOrganization**
> Array<any> listUsersByOrganization()

List all users under the given organization. Each user includes id, firstName, lastName, email, userRole, and login/join times. Use this to find a user\'s ID from their email address.

### Example


```typescript
import { createConfiguration, OrganizationApi } from '';
import type { OrganizationApiListUsersByOrganizationRequest } from '';

const configuration = createConfiguration();
const apiInstance = new OrganizationApi(configuration);

const request: OrganizationApiListUsersByOrganizationRequest = {
    // Organization ID
  orgId: "orgId_example",
};

const data = await apiInstance.listUsersByOrganization(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined


### Return type

**Array<any>**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Success |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **updateOnboardingInfo**
> OnboardingInfo updateOnboardingInfo(data)

Updates the Get Started checklist intent for the organization. Only skippedSteps and dismissed are writable; omitted fields are left unchanged, and a body carrying any other field is rejected with 400.  skippedSteps is a FULL REPLACEMENT array, not a delta: whatever you send becomes the complete set of skipped steps, and omitting a step un-skips it. Build it from the skippedSteps array that GetOnboardingStatus returns — that field is the raw persisted intent, and rebuilding the array from the visible step states instead silently erases intent hidden behind steps that have since completed. Valid values are crm and notification.  The update is organization-scoped: any member\'s change applies to the whole organization, and there is no optimistic-concurrency check — the last write wins. Read with GetOnboardingStatus, modify, then write in one exchange; a copy held across another member\'s write is stale. Available for seller organizations; buyer, reseller and partner organizations receive 404.

### Example


```typescript
import { createConfiguration, OrganizationApi } from '';
import type { OrganizationApiUpdateOnboardingInfoRequest } from '';

const configuration = createConfiguration();
const apiInstance = new OrganizationApi(configuration);

const request: OrganizationApiUpdateOnboardingInfoRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Onboarding intent update
  data: {
    dismissed: true,
    skippedSteps: [
      "skippedSteps_example",
    ],
  },
};

const data = await apiInstance.updateOnboardingInfo(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **UpdateOnboardingInfoParams**| Onboarding intent update |
 **orgId** | [**string**] | Organization ID | defaults to undefined


### Return type

**OnboardingInfo**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Success |  -  |
**400** | Invalid step key, or a backend-owned field was present in the body |  -  |
**404** | Organization not found, or not a seller organization |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


