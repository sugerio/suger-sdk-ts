# .NotificationApi

All URIs are relative to *https://api.suger.cloud*

Method | HTTP request | Description
------------- | ------------- | -------------
[**getNotificationConfigInfo**](NotificationApi.md#getNotificationConfigInfo) | **GET** /org/{orgId}/notificationConfigInfo | get notification config info
[**getNotificationMessage**](NotificationApi.md#getNotificationMessage) | **GET** /org/{orgId}/notificationMessage/{notificationMessageId} | get notification message
[**listNotificationEvents**](NotificationApi.md#listNotificationEvents) | **GET** /org/{orgId}/notificationEvent | list notification events
[**listNotificationEventsByEntity**](NotificationApi.md#listNotificationEventsByEntity) | **GET** /org/{orgId}/notificationEvent/{entityType}/{entityId} | list notification events by entity
[**listNotificationMessages**](NotificationApi.md#listNotificationMessages) | **GET** /org/{orgId}/notificationMessage | list notification messages
[**updateNotificationConfigInfo**](NotificationApi.md#updateNotificationConfigInfo) | **PATCH** /org/{orgId}/notificationConfigInfo | update notification config info


# **getNotificationConfigInfo**
> NotificationConfigInfo getNotificationConfigInfo()

Get the notification config info of the given organization.

### Example


```typescript
import { createConfiguration, NotificationApi } from '';
import type { NotificationApiGetNotificationConfigInfoRequest } from '';

const configuration = createConfiguration();
const apiInstance = new NotificationApi(configuration);

const request: NotificationApiGetNotificationConfigInfoRequest = {
    // Organization ID
  orgId: "orgId_example",
};

const data = await apiInstance.getNotificationConfigInfo(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined


### Return type

**NotificationConfigInfo**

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

# **getNotificationMessage**
> OrmNotificationMessage getNotificationMessage()

Get the notification message of the organization & notification message ID.

### Example


```typescript
import { createConfiguration, NotificationApi } from '';
import type { NotificationApiGetNotificationMessageRequest } from '';

const configuration = createConfiguration();
const apiInstance = new NotificationApi(configuration);

const request: NotificationApiGetNotificationMessageRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Notification Message ID
  notificationMessageId: "notificationMessageId_example",
};

const data = await apiInstance.getNotificationMessage(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **notificationMessageId** | [**string**] | Notification Message ID | defaults to undefined


### Return type

**OrmNotificationMessage**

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

# **listNotificationEvents**
> ListNotificationEventsResponse listNotificationEvents()

List the notification events of the given organization with pagination and optional filters.

### Example


```typescript
import { createConfiguration, NotificationApi } from '';
import type { NotificationApiListNotificationEventsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new NotificationApi(configuration);

const request: NotificationApiListNotificationEventsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // start date (UTC) in YYYY-MM-DD format, default is 30 days before the endDate (optional)
  startDate: "startDate_example",
    // end date (UTC) in YYYY-MM-DD format, default is today (optional)
  endDate: "endDate_example",
    // List pagination size, default 1000, max value is 1000 (optional)
  limit: 1,
    // List pagination offset, default 0 (optional)
  offset: 1,
    // Filter by priorities, separated by comma. Valid values are: LOW, MEDIUM, HIGH, CRITICAL. Omitted or empty means HIGH and CRITICAL only, so LOW events are returned only when LOW is listed explicitly. (optional)
  priorities: "priorities_example",
    // Filter by event message containing the specified string, case-insensitive. (optional)
  message: "message_example",
    // Filter by entity type, case-insensitive, such as OFFER, ENTITLEMENT, PRODUCT or INTEGRATION. Applies to the total count as well as the page. Omitted or empty means every entity type. (optional)
  entityType: "entityType_example",
    // Filter by event action, case-insensitive, such as ACCEPT, CREATE or NEW_CLIENT_SIGNUP. Applies to the total count as well as the page. Omitted or empty means every action. (optional)
  action: "action_example",
};

const data = await apiInstance.listNotificationEvents(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **startDate** | [**string**] | start date (UTC) in YYYY-MM-DD format, default is 30 days before the endDate | (optional) defaults to undefined
 **endDate** | [**string**] | end date (UTC) in YYYY-MM-DD format, default is today | (optional) defaults to undefined
 **limit** | [**number**] | List pagination size, default 1000, max value is 1000 | (optional) defaults to undefined
 **offset** | [**number**] | List pagination offset, default 0 | (optional) defaults to undefined
 **priorities** | [**string**] | Filter by priorities, separated by comma. Valid values are: LOW, MEDIUM, HIGH, CRITICAL. Omitted or empty means HIGH and CRITICAL only, so LOW events are returned only when LOW is listed explicitly. | (optional) defaults to undefined
 **message** | [**string**] | Filter by event message containing the specified string, case-insensitive. | (optional) defaults to undefined
 **entityType** | [**string**] | Filter by entity type, case-insensitive, such as OFFER, ENTITLEMENT, PRODUCT or INTEGRATION. Applies to the total count as well as the page. Omitted or empty means every entity type. | (optional) defaults to undefined
 **action** | [**string**] | Filter by event action, case-insensitive, such as ACCEPT, CREATE or NEW_CLIENT_SIGNUP. Applies to the total count as well as the page. Omitted or empty means every action. | (optional) defaults to undefined


### Return type

**ListNotificationEventsResponse**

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

# **listNotificationEventsByEntity**
> ListNotificationEventsResponse listNotificationEventsByEntity()

List the notification events of the given organization and entity with pagination.

### Example


```typescript
import { createConfiguration, NotificationApi } from '';
import type { NotificationApiListNotificationEventsByEntityRequest } from '';

const configuration = createConfiguration();
const apiInstance = new NotificationApi(configuration);

const request: NotificationApiListNotificationEventsByEntityRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entity type, valid values are: PRODUCT, OFFER, ENTITLEMENT, INTEGRATION etc.
  entityType: "entityType_example",
    // Entity ID
  entityId: "entityId_example",
    // List pagination size, default 1000, max value is 1000 (optional)
  limit: 1,
    // List pagination offset, default 0 (optional)
  offset: 1,
};

const data = await apiInstance.listNotificationEventsByEntity(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entityType** | [**string**] | Entity type, valid values are: PRODUCT, OFFER, ENTITLEMENT, INTEGRATION etc. | defaults to undefined
 **entityId** | [**string**] | Entity ID | defaults to undefined
 **limit** | [**number**] | List pagination size, default 1000, max value is 1000 | (optional) defaults to undefined
 **offset** | [**number**] | List pagination offset, default 0 | (optional) defaults to undefined


### Return type

**ListNotificationEventsResponse**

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

# **listNotificationMessages**
> ListNotificationMessagesResponse listNotificationMessages()

List or search the notification messages of the given organization with pagination.

### Example


```typescript
import { createConfiguration, NotificationApi } from '';
import type { NotificationApiListNotificationMessagesRequest } from '';

const configuration = createConfiguration();
const apiInstance = new NotificationApi(configuration);

const request: NotificationApiListNotificationMessagesRequest = {
    // Organization ID
  orgId: "orgId_example",
    // List pagination size, default 1000, max value is 1000 (optional)
  limit: 1,
    // Keyword to search in subject/content (optional)
  keyword: "keyword_example",
    // List pagination offset, default 0 (optional)
  offset: 1,
};

const data = await apiInstance.listNotificationMessages(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **limit** | [**number**] | List pagination size, default 1000, max value is 1000 | (optional) defaults to undefined
 **keyword** | [**string**] | Keyword to search in subject/content | (optional) defaults to undefined
 **offset** | [**number**] | List pagination offset, default 0 | (optional) defaults to undefined


### Return type

**ListNotificationMessagesResponse**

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

# **updateNotificationConfigInfo**
> NotificationConfigInfo updateNotificationConfigInfo(body)

Replace the notification config info of the given organization with the request body: fields left out of the body are cleared, so send back the whole object from GetNotificationConfigInfo with your changes. Read-only fields (the option lists and allEmailNotificationScopes) and fields that Suger manages are ignored. A key in emailNotificationScopeEventConfigs that is not a known scope, or an invalid per-scope config, returns 400; retired scopes are dropped silently.

### Example


```typescript
import { createConfiguration, NotificationApi } from '';
import type { NotificationApiUpdateNotificationConfigInfoRequest } from '';

const configuration = createConfiguration();
const apiInstance = new NotificationApi(configuration);

const request: NotificationApiUpdateNotificationConfigInfoRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Notification config info
  body: {
    allEmailNotificationScopes: [
      "",
    ],
    crmFieldOptionsByCrm: {
      "key": [
        {
          crm: "SALESFORCE",
          label: "label_example",
          path: "path_example",
        },
      ],
    },
    daysToExpireSoonOfferWorkflowNotification: 1,
    defaultSenderEmail: "defaultSenderEmail_example",
    disableEmailNotificationOnOfferReady: true,
    emailNotificationScopeEventConfigs: {
      "key": {
        bccRecipients: [
          {
            creationTime: "creationTime_example",
            email: "email_example",
            firstName: "firstName_example",
            id: "id_example",
            lastLoginTime: "lastLoginTime_example",
            lastName: "lastName_example",
            lastUpdateTime: "lastUpdateTime_example",
          },
        ],
        ccRecipients: [
          {
            creationTime: "creationTime_example",
            email: "email_example",
            firstName: "firstName_example",
            id: "id_example",
            lastLoginTime: "lastLoginTime_example",
            lastName: "lastName_example",
            lastUpdateTime: "lastUpdateTime_example",
          },
        ],
        crmFieldBccRecipients: [
          {
            crm: ,
            label: "label_example",
            path: "path_example",
          },
        ],
        crmFieldCcRecipients: [
          {
            crm: ,
            label: "label_example",
            path: "path_example",
          },
        ],
        crmFieldRecipients: [
          {
            crm: ,
            label: "label_example",
            path: "path_example",
          },
        ],
        enabled: true,
        entityFieldBccRecipients: [
          {
            field: "OFFER_CREATOR",
            label: "label_example",
          },
        ],
        entityFieldCcRecipients: [
          {
            field: "OFFER_CREATOR",
            label: "label_example",
          },
        ],
        entityFieldRecipients: [
          {
            field: "OFFER_CREATOR",
            label: "label_example",
          },
        ],
        recipients: [
          {
            creationTime: "creationTime_example",
            email: "email_example",
            firstName: "firstName_example",
            id: "id_example",
            lastLoginTime: "lastLoginTime_example",
            lastName: "lastName_example",
            lastUpdateTime: "lastUpdateTime_example",
          },
        ],
        roleGroupBccRecipients: [
          {
            label: "label_example",
            role: ,
          },
        ],
        roleGroupCcRecipients: [
          {
            label: "label_example",
            role: ,
          },
        ],
        roleGroupRecipients: [
          {
            label: "label_example",
            role: ,
          },
        ],
        senderEmailProvider: ,
        templateId: "templateId_example",
      },
    },
    enableEmailNotification: true,
    enableExpireSoonOfferWorkflowNotification: true,
    enableWebhookNotification: true,
    entityFieldOptions: {
      "key": [
        {
          field: "OFFER_CREATOR",
          label: "label_example",
        },
      ],
    },
    foursSenderEmail: "foursSenderEmail_example",
    roleGroupOptionsByEntityType: {
      "key": [
        {
          label: "label_example",
          role: "UNKNOWN",
        },
      ],
    },
    supportSlackChannelID: "supportSlackChannelID_example",
    webhookProductWhitelist: [
      "webhookProductWhitelist_example",
    ],
  },
};

const data = await apiInstance.updateNotificationConfigInfo(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **body** | **NotificationConfigInfo**| Notification config info |
 **orgId** | [**string**] | Organization ID | defaults to undefined


### Return type

**NotificationConfigInfo**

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


