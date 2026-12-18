# .SupportApi

All URIs are relative to *https://api.suger.cloud*

Method | HTTP request | Description
------------- | ------------- | -------------
[**closeSupportTicket**](SupportApi.md#closeSupportTicket) | **PATCH** /org/{orgId}/support/ticket/{ticketId}/close | close support ticket
[**createOrgSupportAttachment**](SupportApi.md#createOrgSupportAttachment) | **POST** /org/{orgId}/support/attachment | create a support attachment before the ticket exists
[**createSupportTicket**](SupportApi.md#createSupportTicket) | **POST** /org/{orgId}/support/ticket | create support ticket
[**createSupportTicketAttachment**](SupportApi.md#createSupportTicketAttachment) | **POST** /org/{orgId}/support/ticket/{ticketId}/attachment | create support ticket attachment
[**createSupportTicketComment**](SupportApi.md#createSupportTicketComment) | **POST** /org/{orgId}/support/ticket/{ticketId}/comment | create support ticket comment
[**downloadSupportTicketAttachment**](SupportApi.md#downloadSupportTicketAttachment) | **GET** /org/{orgId}/support/ticket/{ticketId}/attachment/{attachmentId} | download support ticket attachment
[**downloadSupportTicketFile**](SupportApi.md#downloadSupportTicketFile) | **GET** /org/{orgId}/support/ticket/{ticketId}/attachment/{attachmentId}/file | Download a support-ticket file
[**getSupportTicket**](SupportApi.md#getSupportTicket) | **GET** /org/{orgId}/support/ticket/{ticketId} | get support ticket
[**listSupportTickets**](SupportApi.md#listSupportTickets) | **GET** /org/{orgId}/support/ticket | list support tickets
[**reopenSupportTicket**](SupportApi.md#reopenSupportTicket) | **PATCH** /org/{orgId}/support/ticket/{ticketId}/reopen | reopen support ticket
[**updateSupportTicket**](SupportApi.md#updateSupportTicket) | **PATCH** /org/{orgId}/support/ticket/{ticketId} | update support ticket


# **closeSupportTicket**
> SupportTicket closeSupportTicket()

Close a support ticket, setting its status to DONE. Closing a ticket that is already finished returns 400; an unknown ticket returns 404.

### Example


```typescript
import { createConfiguration, SupportApi } from '';
import type { SupportApiCloseSupportTicketRequest } from '';

const configuration = createConfiguration();
const apiInstance = new SupportApi(configuration);

const request: SupportApiCloseSupportTicketRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Ticket ID
  ticketId: "ticketId_example",
};

const data = await apiInstance.closeSupportTicket(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **ticketId** | [**string**] | Ticket ID | defaults to undefined


### Return type

**SupportTicket**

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

# **createOrgSupportAttachment**
> Array<SupportTicketAttachment> createOrgSupportAttachment()

Stores a file against the organization, with no ticket, for an image pasted while a ticket is still being written. Requires inline=true — there is no ticket to post a timeline comment on — and returns the URL to reference the file by, which belongs in the description the caller is about to submit. Only images can be attached: PNG, JPEG, GIF or WebP, judged by the file\'s bytes, up to 10 MiB each.

### Example


```typescript
import { createConfiguration, SupportApi } from '';
import type { SupportApiCreateOrgSupportAttachmentRequest } from '';

const configuration = createConfiguration();
const apiInstance = new SupportApi(configuration);

const request: SupportApiCreateOrgSupportAttachmentRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Must be `true`
  inline: "inline_example",
    // File to upload
  file: { data: Buffer.from(fs.readFileSync('/path/to/file', 'utf-8')), name: '/path/to/file' },
};

const data = await apiInstance.createOrgSupportAttachment(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **inline** | [**string**] | Must be &#x60;true&#x60; | defaults to undefined
 **file** | [**HttpFile**] | File to upload | defaults to undefined


### Return type

**Array<SupportTicketAttachment>**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad request error |  -  |
**413** | A file is over 10 MiB |  -  |
**415** | A file is not a PNG, JPEG, GIF or WebP image |  -  |
**500** | Internal server error |  -  |
**503** | Attachment upload is not configured for this environment |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **createSupportTicket**
> SupportTicket createSupportTicket(body)

Create a support ticket for the organization. name is the title and description the body. priority must be LOW, NORMAL, HIGH or URGENT; taskType, if set, must be Task (the default), Bug or Feature Request; every watcher must be an existing user ID. Any of these failing returns 400.

### Example


```typescript
import { createConfiguration, SupportApi } from '';
import type { SupportApiCreateSupportTicketRequest } from '';

const configuration = createConfiguration();
const apiInstance = new SupportApi(configuration);

const request: SupportApiCreateSupportTicketRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Ticket create request
  body: {
    assignee: "assignee_example",
    assigneeName: "assigneeName_example",
    attachments: [
      {
        date: "date_example",
        id: "id_example",
        mimetype: "mimetype_example",
        size: 1,
        thumbnailLarge: "thumbnailLarge_example",
        thumbnailMedium: "thumbnailMedium_example",
        thumbnailSmall: "thumbnailSmall_example",
        title: "title_example",
        url: "url_example",
      },
    ],
    closeTime: new Date('1970-01-01T00:00:00.00Z'),
    comments: [
      {
        comment: [
          {
            attachment: {
              date: "date_example",
              id: "id_example",
              mimetype: "mimetype_example",
              size: 1,
              thumbnailLarge: "thumbnailLarge_example",
              thumbnailMedium: "thumbnailMedium_example",
              thumbnailSmall: "thumbnailSmall_example",
              title: "title_example",
              url: "url_example",
            },
            frame: {
              id: "id_example",
              url: "url_example",
            },
            image: {
              extension: "extension_example",
              id: "id_example",
              name: "name_example",
              thumbnailLarge: "thumbnailLarge_example",
              thumbnailMedium: "thumbnailMedium_example",
              thumbnailSmall: "thumbnailSmall_example",
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
            text: "text_example",
            type: "type_example",
          },
        ],
        commentText: "commentText_example",
        creator: ,
        date: "date_example",
        edited: true,
        id: "id_example",
        replies: [
          ,
        ],
      },
    ],
    contentErrorCode: "contentErrorCode_example",
    contentOperation: {
      errorCode: "errorCode_example",
      state: "failed",
    },
    contentState: "available",
    creationTime: new Date('1970-01-01T00:00:00.00Z'),
    creator: "creator_example",
    creatorName: "creatorName_example",
    description: "description_example",
    dueTime: new Date('1970-01-01T00:00:00.00Z'),
    githubIssueNumber: 1,
    id: "id_example",
    name: "name_example",
    organizationId: "organizationId_example",
    organizationName: "organizationName_example",
    priority: "LOW",
    productManagerId: "productManagerId_example",
    productManagerName: "productManagerName_example",
    sprintNumber: 1,
    status: "TODO",
    syncState: "syncState_example",
    tags: [
      "tags_example",
    ],
    taskType: "Task",
    watcherNames: [
      "watcherNames_example",
    ],
    watchers: [
      "watchers_example",
    ],
  },
};

const data = await apiInstance.createSupportTicket(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **body** | **SupportTicket**| Ticket create request |
 **orgId** | [**string**] | Organization ID | defaults to undefined


### Return type

**SupportTicket**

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

# **createSupportTicketAttachment**
> Array<SupportTicketAttachment> createSupportTicketAttachment()

Attaches up to 10 files to the ticket, each posted to its timeline, up to 10 MiB each. PNG, JPEG, GIF and WebP images are embedded in the comment; any other file, such as a PDF, CSV or Office document, is linked for download. With inline=true only images can be attached, judged by the file\'s bytes. The whole batch is checked before any file is stored.

### Example


```typescript
import { createConfiguration, SupportApi } from '';
import type { SupportApiCreateSupportTicketAttachmentRequest } from '';

const configuration = createConfiguration();
const apiInstance = new SupportApi(configuration);

const request: SupportApiCreateSupportTicketAttachmentRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Ticket ID
  ticketId: "ticketId_example",
    // File to upload
  file: { data: Buffer.from(fs.readFileSync('/path/to/file', 'utf-8')), name: '/path/to/file' },
};

const data = await apiInstance.createSupportTicketAttachment(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **ticketId** | [**string**] | Ticket ID | defaults to undefined
 **file** | [**HttpFile**] | File to upload | defaults to undefined


### Return type

**Array<SupportTicketAttachment>**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad request error |  -  |
**413** | A file is over 10 MiB |  -  |
**415** | With inline&#x3D;true, a file is not a PNG, JPEG, GIF or WebP image |  -  |
**500** | Internal server error |  -  |
**503** | Attachment upload is not configured for this environment |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **createSupportTicketComment**
> SupportTicketComment createSupportTicketComment(body)

Add a comment (comment_text) to a support ticket\'s timeline. Comments cannot be added to a finished ticket (400), only users can comment (API clients receive 405), and an unknown ticket returns 404.

### Example


```typescript
import { createConfiguration, SupportApi } from '';
import type { SupportApiCreateSupportTicketCommentRequest } from '';

const configuration = createConfiguration();
const apiInstance = new SupportApi(configuration);

const request: SupportApiCreateSupportTicketCommentRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Ticket ID
  ticketId: "ticketId_example",
    // Comment to add
  body: {
    comment: [
      {
        attachment: {
          date: "date_example",
          id: "id_example",
          mimetype: "mimetype_example",
          size: 1,
          thumbnailLarge: "thumbnailLarge_example",
          thumbnailMedium: "thumbnailMedium_example",
          thumbnailSmall: "thumbnailSmall_example",
          title: "title_example",
          url: "url_example",
        },
        frame: {
          id: "id_example",
          url: "url_example",
        },
        image: {
          extension: "extension_example",
          id: "id_example",
          name: "name_example",
          thumbnailLarge: "thumbnailLarge_example",
          thumbnailMedium: "thumbnailMedium_example",
          thumbnailSmall: "thumbnailSmall_example",
          title: "title_example",
          type: "type_example",
          url: "url_example",
        },
        text: "text_example",
        type: "type_example",
      },
    ],
    commentText: "commentText_example",
    creator: ,
    date: "date_example",
    edited: true,
    id: "id_example",
    replies: [
      ,
    ],
  },
};

const data = await apiInstance.createSupportTicketComment(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **body** | **SupportTicketComment**| Comment to add |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **ticketId** | [**string**] | Ticket ID | defaults to undefined


### Return type

**SupportTicketComment**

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

# **downloadSupportTicketAttachment**
> SupportTicketAttachmentURL downloadSupportTicketAttachment()

Authenticated download of a support-ticket attachment. Verifies that the caller\'s org owns the ticket and that the ticket references this attachment, then redirects to a short-lived signed URL. Pass format=JSON to receive that URL in the response body, which is what a browser requires: it cannot follow this redirect, because the Authorization header makes the request preflighted and a preflighted request that is redirected to another origin fails.

### Example


```typescript
import { createConfiguration, SupportApi } from '';
import type { SupportApiDownloadSupportTicketAttachmentRequest } from '';

const configuration = createConfiguration();
const apiInstance = new SupportApi(configuration);

const request: SupportApiDownloadSupportTicketAttachmentRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Ticket ID
  ticketId: "ticketId_example",
    // Attachment ID
  attachmentId: "attachmentId_example",
    // Set to JSON to receive the signed URL in the response body. Omit for the default redirect. (optional)
  format: "format_example",
};

const data = await apiInstance.downloadSupportTicketAttachment(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **ticketId** | [**string**] | Ticket ID | defaults to undefined
 **attachmentId** | [**string**] | Attachment ID | defaults to undefined
 **format** | [**string**] | Set to JSON to receive the signed URL in the response body. Omit for the default redirect. | (optional) defaults to undefined


### Return type

**SupportTicketAttachmentURL**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/octet-stream, application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | The signed URL (format&#x3D;JSON only) |  -  |
**302** | Redirect to a short-lived download URL |  -  |
**404** | Not found |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **downloadSupportTicketFile**
> HttpFile downloadSupportTicketFile()

Downloads a GitHub Release file referenced by the ticket. Requires ticket read permission.

### Example


```typescript
import { createConfiguration, SupportApi } from '';
import type { SupportApiDownloadSupportTicketFileRequest } from '';

const configuration = createConfiguration();
const apiInstance = new SupportApi(configuration);

const request: SupportApiDownloadSupportTicketFileRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Ticket ID
  ticketId: "ticketId_example",
    // Attachment ID
  attachmentId: "attachmentId_example",
};

const data = await apiInstance.downloadSupportTicketFile(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **ticketId** | [**string**] | Ticket ID | defaults to undefined
 **attachmentId** | [**string**] | Attachment ID | defaults to undefined


### Return type

**HttpFile**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/octet-stream


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Attachment bytes |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **getSupportTicket**
> SupportTicket getSupportTicket()

Get a support ticket with its description and comment timeline. Returns 404 when the organization has no such ticket.

### Example


```typescript
import { createConfiguration, SupportApi } from '';
import type { SupportApiGetSupportTicketRequest } from '';

const configuration = createConfiguration();
const apiInstance = new SupportApi(configuration);

const request: SupportApiGetSupportTicketRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Ticket ID
  ticketId: "ticketId_example",
};

const data = await apiInstance.getSupportTicket(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **ticketId** | [**string**] | Ticket ID | defaults to undefined


### Return type

**SupportTicket**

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

# **listSupportTickets**
> ListSupportTicketsResponse listSupportTickets()

List the organization\'s support tickets, newest first. Deleted tickets are not listed. totalCount is returned only on the first page (offset 0). An invalid limit or offset returns 400.

### Example


```typescript
import { createConfiguration, SupportApi } from '';
import type { SupportApiListSupportTicketsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new SupportApi(configuration);

const request: SupportApiListSupportTicketsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // List pagination size, default 1000, max value is 1000 (optional)
  limit: 1,
    // List pagination offset, default 0 (optional)
  offset: 1,
};

const data = await apiInstance.listSupportTickets(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **limit** | [**number**] | List pagination size, default 1000, max value is 1000 | (optional) defaults to undefined
 **offset** | [**number**] | List pagination offset, default 0 | (optional) defaults to undefined


### Return type

**ListSupportTicketsResponse**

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

# **reopenSupportTicket**
> SupportTicket reopenSupportTicket()

Reopen a finished support ticket, setting its status to OPEN. Reopening a ticket that is not finished returns 400; an unknown ticket returns 404.

### Example


```typescript
import { createConfiguration, SupportApi } from '';
import type { SupportApiReopenSupportTicketRequest } from '';

const configuration = createConfiguration();
const apiInstance = new SupportApi(configuration);

const request: SupportApiReopenSupportTicketRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Ticket ID
  ticketId: "ticketId_example",
};

const data = await apiInstance.reopenSupportTicket(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **ticketId** | [**string**] | Ticket ID | defaults to undefined


### Return type

**SupportTicket**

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

# **updateSupportTicket**
> SupportTicket updateSupportTicket(body)

Update a support ticket\'s priority and watchers. priority is required and must be LOW, NORMAL, HIGH or URGENT; watchers replaces the watcher list, and each must be an existing user ID. Use CloseSupportTicket and ReopenSupportTicket to change the status. Returns 404 when the organization has no such ticket, and 409 while the ticket is being migrated.

### Example


```typescript
import { createConfiguration, SupportApi } from '';
import type { SupportApiUpdateSupportTicketRequest } from '';

const configuration = createConfiguration();
const apiInstance = new SupportApi(configuration);

const request: SupportApiUpdateSupportTicketRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Ticket ID
  ticketId: "ticketId_example",
    // Ticket update request
  body: {
    priority: "LOW",
    watchers: [
      "watchers_example",
    ],
  },
};

const data = await apiInstance.updateSupportTicket(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **body** | **UpdateSupportTicketRequest**| Ticket update request |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **ticketId** | [**string**] | Ticket ID | defaults to undefined


### Return type

**SupportTicket**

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


