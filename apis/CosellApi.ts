// TODO: better import syntax?
import {BaseAPIRequestFactory, RequiredError, COLLECTION_FORMATS} from './baseapi';
import {Configuration} from '../configuration';
import {RequestContext, HttpMethod, ResponseContext, HttpFile, HttpInfo} from '../http/http';
import {ObjectSerializer} from '../models/ObjectSerializer';
import {ApiException} from './exception';
import {canConsumeForm, isCodeInRange} from '../util';
import {SecurityAuthentication} from '../auth/auth';


import { CosellAgentReferralState } from '../models/CosellAgentReferralState';
import { CosellDashboardData } from '../models/CosellDashboardData';
import { ErrorResponse } from '../models/ErrorResponse';
import { InvitePartnerCollaborationRequest } from '../models/InvitePartnerCollaborationRequest';
import { ListCosellReferralsResponse } from '../models/ListCosellReferralsResponse';
import { MicrosoftSolutionLookupResponse } from '../models/MicrosoftSolutionLookupResponse';
import { OperationExecutionDetails } from '../models/OperationExecutionDetails';
import { OrmCosellLead } from '../models/OrmCosellLead';
import { OrmCosellReferral } from '../models/OrmCosellReferral';
import { PartnerContactsResponse } from '../models/PartnerContactsResponse';
import { ProposeCosellReferralUpdateRequest } from '../models/ProposeCosellReferralUpdateRequest';
import { ReferralFundingRecommendation } from '../models/ReferralFundingRecommendation';
import { SharedBatchCreateCosellReferralsRequest } from '../models/SharedBatchCreateCosellReferralsRequest';
import { StructsBatchPreviewCosellReferralsRequest } from '../models/StructsBatchPreviewCosellReferralsRequest';
import { StructsPartnerConnectionSearchResult } from '../models/StructsPartnerConnectionSearchResult';
import { StructsPredictQualityScoreRequest } from '../models/StructsPredictQualityScoreRequest';
import { StructsPredictQualityScoreResponse } from '../models/StructsPredictQualityScoreResponse';
import { StructsValidateReferralRequest } from '../models/StructsValidateReferralRequest';
import { StructsValidateReferralResponse } from '../models/StructsValidateReferralResponse';
import { ThirdPartySolutionLookupResponse } from '../models/ThirdPartySolutionLookupResponse';

/**
 * no description
 */
export class CosellApiRequestFactory extends BaseAPIRequestFactory {

    /**
     * Accept a PENDING AWS Partner Central lead invitation for this organization, which starts the outbound sync that records the acceptance with AWS. Returns the operation details for that run. The lead must still be PENDING: any other invitation status returns 400 naming the status it is in, since an accepted, rejected or expired invitation cannot be accepted again. Accepting does not qualify the lead or convert it into an opportunity, and sends nothing to the customer.
     * Accept a co-sell lead invitation
     * @param orgId Organization ID
     * @param leadId Co-sell Lead ID
     */
    public async acceptLead(orgId: string, leadId: string, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("CosellApi", "acceptLead", "orgId");
        }


        // verify required parameter 'leadId' is not null or undefined
        if (leadId === null || leadId === undefined) {
            throw new RequiredError("CosellApi", "acceptLead", "leadId");
        }


        // Path Params
        const localVarPath = '/org/{orgId}/cosell/lead/{leadId}/accept'
            .replace('{' + 'orgId' + '}', encodeURIComponent(String(orgId)))
            .replace('{' + 'leadId' + '}', encodeURIComponent(String(leadId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.POST);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")


        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["APIKeyAuth"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * Send a collaboration invitation to another Microsoft partner on an existing Azure co-sell referral. This is part of Azure Partner Center\'s multi-partner co-sell flow and has no AWS / GCP equivalent.  Preconditions (handler will reject otherwise): the referral must already exist in Partner Center (has a non-empty `engagementId`), must be Outgoing (originated by your org), must not be Closed, and the invited partner must not be the owner or already invited.  Side effect: calls Microsoft Partner Center API. The invited partner will see the referral on their side and can accept / decline.  Use this when: user explicitly wants to invite another partner onto an Azure referral. Do NOT use for AWS or GCP referrals — those use different mechanisms.
     * Invite a partner to collaborate on an Azure referral (Azure only)
     * @param orgId Organization ID
     * @param referralId Cosell Referral ID
     * @param data Invite partner collaboration request
     */
    public async azureInvitePartnerCollaboration(orgId: string, referralId: string, data: InvitePartnerCollaborationRequest, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("CosellApi", "azureInvitePartnerCollaboration", "orgId");
        }


        // verify required parameter 'referralId' is not null or undefined
        if (referralId === null || referralId === undefined) {
            throw new RequiredError("CosellApi", "azureInvitePartnerCollaboration", "referralId");
        }


        // verify required parameter 'data' is not null or undefined
        if (data === null || data === undefined) {
            throw new RequiredError("CosellApi", "azureInvitePartnerCollaboration", "data");
        }


        // Path Params
        const localVarPath = '/org/{orgId}/cosell/partner/AZURE/referral/{referralId}/invitePartner'
            .replace('{' + 'orgId' + '}', encodeURIComponent(String(orgId)))
            .replace('{' + 'referralId' + '}', encodeURIComponent(String(referralId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.POST);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")


        // Body Params
        const contentType = ObjectSerializer.getPreferredMediaType([
            "application/json"
        ]);
        requestContext.setHeaderParam("Content-Type", contentType);
        const serializedBody = ObjectSerializer.stringify(
            ObjectSerializer.serialize(data, "InvitePartnerCollaborationRequest", ""),
            contentType
        );
        requestContext.setBody(serializedBody);

        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["APIKeyAuth"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * Search Microsoft\'s own products (Azure, Microsoft 365, Dynamics and the rest of the first-party catalog) by name and return the matches, each with the product identifier, name, publisher and price-list id.  Use it to turn a product name a person used (\"Azure Kubernetes Service\") into the identifier an Azure co-sell referral needs. An Azure referral requires at least one entry under `details.requirements.solutions`, and the id in that entry comes from here — it is a Microsoft catalog identifier that cannot be guessed or composed. Search first, pick the match, then pass its id to CreateCosellReferral.  This searches Microsoft\'s first-party catalog. For a solution published by another company, use AzureThirdPartySolutionLookup. Reads the catalog through this organization\'s Microsoft Partner Center connection and changes nothing; an organization with no Azure connection cannot use it. Returns at most 50 matches, so search a distinctive part of the name.
     * Search Microsoft first-party products for an Azure co-sell
     * @param orgId Organization ID
     * @param searchTerm Search term for Microsoft solution lookup
     */
    public async azureMicrosoftSolutionLookup(orgId: string, searchTerm: string, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("CosellApi", "azureMicrosoftSolutionLookup", "orgId");
        }


        // verify required parameter 'searchTerm' is not null or undefined
        if (searchTerm === null || searchTerm === undefined) {
            throw new RequiredError("CosellApi", "azureMicrosoftSolutionLookup", "searchTerm");
        }


        // Path Params
        const localVarPath = '/org/{orgId}/cosell/partner/AZURE/microsoftSolutions/lookup/{searchTerm}'
            .replace('{' + 'orgId' + '}', encodeURIComponent(String(orgId)))
            .replace('{' + 'searchTerm' + '}', encodeURIComponent(String(searchTerm)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.GET);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")


        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["APIKeyAuth"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * Search the solutions published by companies other than Microsoft in the Partner Center catalog, and return the matches with their identifiers and publisher names.  Use it the same way as AzureMicrosoftSolutionLookup — to turn a solution name into the identifier an Azure co-sell referral needs under `details.requirements.solutions` — when the solution belongs to an ISV. Search here, pick the match, then pass its id to CreateCosellReferral.  Search Microsoft\'s own products with AzureMicrosoftSolutionLookup; this covers everything published by someone else, including your own listings. Reads the catalog through this organization\'s Microsoft Partner Center connection and changes nothing.
     * Search third-party solutions for an Azure co-sell
     * @param orgId Organization ID
     * @param searchTerm Search term for third-party solution lookup
     */
    public async azureThirdPartySolutionLookup(orgId: string, searchTerm: string, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("CosellApi", "azureThirdPartySolutionLookup", "orgId");
        }


        // verify required parameter 'searchTerm' is not null or undefined
        if (searchTerm === null || searchTerm === undefined) {
            throw new RequiredError("CosellApi", "azureThirdPartySolutionLookup", "searchTerm");
        }


        // Path Params
        const localVarPath = '/org/{orgId}/cosell/partner/AZURE/thirdPartySolutions/lookup/{searchTerm}'
            .replace('{' + 'orgId' + '}', encodeURIComponent(String(orgId)))
            .replace('{' + 'searchTerm' + '}', encodeURIComponent(String(searchTerm)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.GET);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")


        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["APIKeyAuth"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * Create 2 to 30 co-sell referrals in one call, submitted to the partner one after another; send one batch at a time. Supports AWS / AZURE / GCP / ORACLE (CRM-driven bulk share). Each item in the batch is an `orm.CosellReferral` value following the same partner-specific nested required-field rules as CreateCosellReferral — see that operation\'s description for the exact `info.aceOpportunityV2` / `info.microsoftReferralSet` / `info.gcpOpportunityV2` / `info.oracleCceEngagement` paths. An ORACLE item Oracle would refuse is stored CREATE_FAILED with the reason and the others go on; while the organization requires a person to approve referrals, each ORACLE item is held as DRAFT. An ORACLE batch needs crmPartner SALESFORCE, HUBSPOT or DYNAMICS365, with each key that CRM\'s record ID; otherwise it answers 400. An ORACLE item whose CRM record already has an Oracle referral is skipped, since Oracle cannot remove an engagement; if that referral\'s create failed, that same referral is submitted again. A SUGER bulk deal-registration upload is the AI service operation BatchCreateSugerCosellReferrals; this operation answers 400 naming it.  IMPORTANT: a batch takes at most 30 referrals. Split a larger set into batches and send them one after another, each once the one before it has finished.  Only one bulk share per organization per cloud runs at a time, whichever CRM it comes from. While one is running, another for the same cloud answers 409 and nothing is created; send it again once the running one has finished.  Use this when: user wants to share 2 or more opportunities with a partner. For a single referral, use CreateCosellReferral.  For an AI agent (an org OAuth app calling through the Suger MCP): an ORACLE batch is refused, as a single Oracle create is; a person submits those. Every other item follows the agent rules in CreateCosellReferral\'s description — new referrals only. A batch for AWS, AZURE or GCP is refused outright while the organization requires a person to approve referrals, because the batch path cannot hold them as DRAFT; create those one at a time with CreateCosellReferral, one call after another and never in parallel, so each is held properly. An AWS item whose submitted text, after validation, carries something an agent may not send is recorded as CREATE_FAILED for a person; it is not refused with a 400.
     * Batch create co-sell referrals
     * @param orgId Organization ID
     * @param data Batch create request
     */
    public async batchCreateCosellReferrals(orgId: string, data: SharedBatchCreateCosellReferralsRequest, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("CosellApi", "batchCreateCosellReferrals", "orgId");
        }


        // verify required parameter 'data' is not null or undefined
        if (data === null || data === undefined) {
            throw new RequiredError("CosellApi", "batchCreateCosellReferrals", "data");
        }


        // Path Params
        const localVarPath = '/org/{orgId}/cosell/referral/batchCreate'
            .replace('{' + 'orgId' + '}', encodeURIComponent(String(orgId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.POST);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")


        // Body Params
        const contentType = ObjectSerializer.getPreferredMediaType([
            "application/json"
        ]);
        requestContext.setHeaderParam("Content-Type", contentType);
        const serializedBody = ObjectSerializer.stringify(
            ObjectSerializer.serialize(data, "SharedBatchCreateCosellReferralsRequest", ""),
            contentType
        );
        requestContext.setBody(serializedBody);

        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["APIKeyAuth"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * Read one or more CRM records (for example Salesforce Opportunities) and return what each would look like as a co-sell referral for a chosen cloud partner, with the seller\'s CRM field values already mapped onto that partner\'s opportunity fields. Nothing is created or modified — not in Suger and not in the CRM.  Use this when a seller wants to share an opportunity with a cloud partner and it already exists in their CRM: read it here first, show the seller the mapped result, and then pass that content to CreateCosellReferral. Offer this path before asking a seller to type opportunity details by hand.  `crmPartner` is where the records come from (SALESFORCE, HUBSPOT, DYNAMICS365). `crmRecordIds` are that system\'s record IDs — Salesforce Opportunity IDs are 15 or 18 characters and begin with `006`. `partner` is the cloud partner the referral is destined for (AWS, AZURE, GCP, ORACLE); the same CRM record maps differently per partner, so pass the one the seller intends to share with. An ORACLE result is the engagement to create in `info.oracleCceEngagement`; its commercial line has no product until one is chosen from ListOracleSalesCatalogItems.  Keep the batch small (at most 20 records) to stay within CRM API limits.  To find out which required partner fields the mapped result is still missing, pass that result to ValidateReferral.  A SUGER preview (a co-sell shared with a partner company through Suger) is the AI service operation BatchPreviewSugerCosellReferrals; this operation answers 400 naming it.
     * Preview co-sell referrals mapped from CRM records
     * @param orgId Organization ID
     * @param data Batch preview request
     */
    public async batchPreviewCosellReferrals(orgId: string, data: StructsBatchPreviewCosellReferralsRequest, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("CosellApi", "batchPreviewCosellReferrals", "orgId");
        }


        // verify required parameter 'data' is not null or undefined
        if (data === null || data === undefined) {
            throw new RequiredError("CosellApi", "batchPreviewCosellReferrals", "data");
        }


        // Path Params
        const localVarPath = '/org/{orgId}/cosell/referral/batchPreview'
            .replace('{' + 'orgId' + '}', encodeURIComponent(String(orgId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.POST);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")


        // Body Params
        const contentType = ObjectSerializer.getPreferredMediaType([
            "application/json"
        ]);
        requestContext.setHeaderParam("Content-Type", contentType);
        const serializedBody = ObjectSerializer.stringify(
            ObjectSerializer.serialize(data, "StructsBatchPreviewCosellReferralsRequest", ""),
            contentType
        );
        requestContext.setBody(serializedBody);

        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["APIKeyAuth"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * Share ONE opportunity with AWS / AZURE / GCP; for several, use BatchCreateCosellReferrals, never parallel calls. Creates a new outbound co-sell referral to share a sales opportunity with a cloud partner, and can also resubmit a previously failed referral.  Request body is `orm.CosellReferral` with `partner` set and the partner-specific opportunity nested under `info` (NOT flat top-level fields). Required nested paths by partner: - AWS (`info.aceOpportunityV2`, field names as GetCosellReferral returns them, e.g. `Customer.Account.CompanyName`): `Customer.Account.CompanyName`, `.Industry` (ACE industry list), `.WebsiteUrl` (unless `NationalSecurity` is Yes), `.Address.CountryCode`, `.Address.PostalCode` in that country\'s format, `.Address.StateOrRegion` for the US; `PrimaryNeedsFromAws` (at least one); `Project.CustomerBusinessProblem` (at least 20 characters); `RelatedEntityIdentifiers.Solutions` (at least one ACE solution id); `LifeCycle.TargetCloseDate` (YYYY-MM-DD, no more than 30 days in the past). Send `Project.Title` too: it names the opportunity in ACE and is what the duplicate check in ValidateReferral matches on. - AZURE (`info.createMicrosoftReferralRequest` -- not the `info.microsoftReferralSet` that GetCosellReferral returns): `name` (Deal Name); at least one `team[]` entry with `email`/`firstName`/`lastName`; `details.closingDateTime` (today or later); `details.dealValue` above 0; `details.requirements.solutions` (at least one, see below); and `details.requirements.additionalRequirements.attributes` holding a `SolutionArea` with its matching `Conversation`, plus `CustomerMarketplaceIntent` (set to HaveNotDecided when omitted). Country, currency and phone default to US / USD when omitted. - AZURE co-sell vs partner-led: `invitations[]` decides it. An entry with `organizationId` `msft` and an `assistanceRequestCode` other than NoHelpRequired (WorkloadSpecificValueProposition, CustomerTechnicalArchitecture, ProofOfConceptOrDemo, QuotesOrLicensing, PostSalesCustomerSuccess, GeneralOrOther) makes it a co-sell: the referral is type Shared with deal type IPCosell (or ServicesCosell when sent, which also needs a `PartnerRole` attribute), and `customerProfile.team` must hold a customer contact whose email domain differs from your team\'s. With no such invitation it is partner-led: type Independent, deal type Private. Microsoft\'s copy of a co-sell is created after yours, on the same engagement. - GCP:   `info.gcpOpportunityV2.customerInfo.customerDetails.organizationName`, `.domain`, `.address.regionCode`, `.industry`, `.employeeCount`, and `info.gcpOpportunityV2.customerInfo.contact.{givenName,familyName,email}`.  Call ValidateReferral first to surface missing fields.  AZURE requires at least one entry under `details.requirements.solutions`, and its `id` is a Microsoft Partner Center catalog identifier — resolve it with AzureMicrosoftSolutionLookup (Microsoft\'s own products) or AzureThirdPartySolutionLookup (published by anyone else) and pass the id you get back. It cannot be guessed from the product name.  `id` is optional and is chosen by you: any string of at most 36 characters, unique in your organization; a UUID is generated when it is omitted. Always send one, so a retry can be matched to the first attempt. For AWS, AZURE and GCP, an `id` that names a referral of another partner (another cloud, an Oracle CCE or a SUGER referral) is refused with 409 and that referral is left unchanged; leave the `id` out, or choose a new one, to create the referral.  Retrying: the partner submission runs after this call returns, so a 500 never means the partner already has the opportunity -- but calling create again with the same `id` overwrites the stored referral and submits it to the partner again; AWS may reject the repeat as a \"Duplicate Record\", leaving the referral CREATE_FAILED. Before retrying, call GetCosellReferral with your `id`: if it is not found, retry with the same body; if it is PENDING_CREATE, wait and poll, since the submission is in progress -- unless the 500 said the create workflow failed to start, in which case retry with the same body; if it is CREATE_FAILED, resubmit as described below; any other status means the create succeeded, so do not call create again.  Submission is automatic: the create workflow fires immediately and submits to the partner — DO NOT call SyncSingleReferral afterwards for the initial submit. Resulting status is PENDING_CREATE on success, or CREATE_FAILED if the partner API rejects. To resubmit a CREATE_FAILED referral, fetch it with GetCosellReferral and re-call this endpoint with that same body (same `id`, with any fields fixed; for AZURE send the corrected `info.createMicrosoftReferralRequest`, and only when `info.microsoftReferralSet.self.id` is still empty -- a non-empty one means Partner Center already holds the referral) — do NOT use UpdateCosellReferral for this: resubmitting runs different validation than an edit, and for AWS the update is rejected outright.  Exception: if the org has the referral approval process enabled AND the referral\'s `approvalInfo.status` is not \"Approved\" (and this is a brand-new referral, not a resubmit), the referral is saved as DRAFT and the workflow does NOT fire. The user must approve via the Suger Console before the workflow runs.  Note that PATCH UpdateCosellReferral accepts business-field edits but the unified `status` is recomputed server-side from partner-specific fields (e.g. AWS uses `info.aceOpportunityV2.lifeCycle`), so passing a top-level `status` is not how you change state.  `partner` selects the cloud provider the opportunity is shared with: AWS, AZURE, GCP or ORACLE. Sharing with another company you partner with through Suger (partner SUGER) is the AI service operation CreateSugerCosellReferral; this operation answers 400 naming it.  Partner ORACLE creates an engagement in Oracle CCE from `info.oracleCceEngagement`: `engagementName`, `estimatedCloseDate` (YYYY-MM-DD), `customer` (`name`, `address.addressLine1`, `address.city`, `address.countryCode`), `commercialLines` (`productId` and attribute codes from ListOracleSalesCatalogItems, `estimatedAmount.value` as a decimal string, `estimatedAmount.currencyCode`) and `contacts` (partner sales reps, exactly one of them primary, and at least one customer contact). A missing or malformed field is answered 400 naming it. The response\'s `referralId` is the referral, PENDING_CREATE until Oracle confirms it (IN_REVIEW, with `externalId`) or refuses it (CREATE_FAILED, with Oracle\'s message in `errorMessages`). Send a CREATE_FAILED referral again with its `id` once fixed. A referral that already has an Oracle engagement, or whose create is still in progress, is answered 409. AI agents cannot create ORACLE referrals.  Use this when: user wants to share a sales opportunity with a cloud provider (AWS, AZURE, GCP, ORACLE).  Several referrals: AWS accepts about one write per second per partner account, and creates sent in parallel compete for it, so some time out and are left in PENDING_CREATE with no AWS opportunity. Send several referrals with BatchCreateCosellReferrals (up to 30 per call), which submits them one after another, and send one batch at a time: wait until a batch\'s referrals have left PENDING_CREATE before sending the next. Through the Suger MCP, an AWS create is answered 429, and nothing is saved, while 5 of the organization\'s AWS creates are still in progress. A create is in progress until it leaves PENDING_CREATE or is 10 minutes old, so creates are accepted again once fewer than 5 are, and the ones counted stop counting within 10 minutes. ListCosellReferrals with `q=(and (= partner \"AWS\") (= status \"PENDING_CREATE\"))` lists the AWS referrals in PENDING_CREATE.  For an AI agent (an org OAuth app calling through the Suger MCP) this operation creates only, and the paragraphs above on retrying and on resubmitting a CREATE_FAILED referral do not apply to you. Sending the `id` of a referral that already exists is refused, and so is sending a partner\'s own opportunity id (`info.aceOpportunityV2.id`, `info.gcpOpportunityV2.name`) that the organization already holds — both of those change an existing referral, and the refusal names how: with UpdateCosellReferral where you may change that referral, otherwise by a person in the Suger Console (who also resubmits a CREATE_FAILED referral). `approvalInfo`, `externalId`, `status`, `forceCreate` and the partner\'s opportunity id are ignored on your creates, so a create always creates, and so are `metaInfo.awsInvitePartnerRequests` and every `info.createMicrosoftReferralRequest.invitations` entry other than Microsoft\'s (`msft`): inviting a partner company onto the opportunity is left to a person. For AWS, text an agent may not send is refused both as you send it and as it is submitted, after Suger\'s validation, which may shorten fields or write a missing or too-short `project.customerBusinessProblem`: send that field complete. It is held as DRAFT whenever the organization requires a person to approve referrals.
     * Create one co-sell referral (outbound)
     * @param orgId Organization ID
     * @param data Cosell referral to create
     * @param forceCreate Force creation in DB regardless of cloud partner submission result
     */
    public async createCosellReferral(orgId: string, data: OrmCosellReferral, forceCreate?: boolean, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("CosellApi", "createCosellReferral", "orgId");
        }


        // verify required parameter 'data' is not null or undefined
        if (data === null || data === undefined) {
            throw new RequiredError("CosellApi", "createCosellReferral", "data");
        }



        // Path Params
        const localVarPath = '/org/{orgId}/cosell/referral'
            .replace('{' + 'orgId' + '}', encodeURIComponent(String(orgId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.POST);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")

        // Query Params
        if (forceCreate !== undefined) {
            requestContext.setQueryParam("forceCreate", ObjectSerializer.serialize(forceCreate, "boolean", ""));
        }


        // Body Params
        const contentType = ObjectSerializer.getPreferredMediaType([
            "application/json"
        ]);
        requestContext.setHeaderParam("Content-Type", contentType);
        const serializedBody = ObjectSerializer.stringify(
            ObjectSerializer.serialize(data, "OrmCosellReferral", ""),
            contentType
        );
        requestContext.setBody(serializedBody);

        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["APIKeyAuth"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * Retrieve co-sell analytics for the organization. The response shape depends on the `page` query param: - (page omitted): legacy 12-month overview (Overview + CntMonthly only; a different schema from the page-specific responses below) - performance: aggregate KPIs over the period (pipeline, win rate, etc.) — pass `page=performance` explicitly - actions: outstanding referrals needing user action - logs: time-ordered execution log (returns ListOperationsResponse, not CosellDashboardData)  Time window controlled by `period` (7d, 30d default, quarter, year, or `custom_<YYYY-MM-DD>_<YYYY-MM-DD>` for an explicit range). On the logs page, further narrow with `partner` (AWS / AZURE / GCP), `action`, `status` (Temporal workflow status: Running/Completed/Failed/Canceled/Terminated/ContinuedAsNew/TimedOut — NOT the Suger referral status enum), and `search` (free text or UUID).  Use this when: user asks for co-sell KPIs, pipeline summary, or recent activity.
     * Get co-sell dashboard / insights
     * @param orgId Organization ID
     * @param contactId Optional contact ID to filter referrals (legacy mode)
     * @param page Dashboard page: performance (default), actions, logs
     * @param period Time period: 7d, 30d (default), quarter, year
     * @param nocache Bypass cache and force fresh data
     * @param action Filter by cosell action type (logs page only, e.g. AutoCreate)
     * @param partner Filter by cloud partner (logs page only, e.g. AWS)
     * @param status Filter by Temporal execution status (logs page only). One of: Running, Completed, Failed, Canceled, Terminated, ContinuedAsNew, TimedOut.
     * @param search Search referrals by name, external ID, or UUID (logs page only)
     * @param offsetToken Pagination cursor for the logs page; echo the token from the previous response to fetch the next page
     * @param pageSize Page size (logs page only). 1–100, default 50.
     */
    public async getCosellDashboard(orgId: string, contactId?: string, page?: string, period?: string, nocache?: boolean, action?: string, partner?: string, status?: string, search?: string, offsetToken?: string, pageSize?: number, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("CosellApi", "getCosellDashboard", "orgId");
        }












        // Path Params
        const localVarPath = '/org/{orgId}/cosell/metric'
            .replace('{' + 'orgId' + '}', encodeURIComponent(String(orgId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.GET);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")

        // Query Params
        if (contactId !== undefined) {
            requestContext.setQueryParam("contactId", ObjectSerializer.serialize(contactId, "string", ""));
        }

        // Query Params
        if (page !== undefined) {
            requestContext.setQueryParam("page", ObjectSerializer.serialize(page, "string", ""));
        }

        // Query Params
        if (period !== undefined) {
            requestContext.setQueryParam("period", ObjectSerializer.serialize(period, "string", ""));
        }

        // Query Params
        if (nocache !== undefined) {
            requestContext.setQueryParam("nocache", ObjectSerializer.serialize(nocache, "boolean", ""));
        }

        // Query Params
        if (action !== undefined) {
            requestContext.setQueryParam("action", ObjectSerializer.serialize(action, "string", ""));
        }

        // Query Params
        if (partner !== undefined) {
            requestContext.setQueryParam("partner", ObjectSerializer.serialize(partner, "string", ""));
        }

        // Query Params
        if (status !== undefined) {
            requestContext.setQueryParam("status", ObjectSerializer.serialize(status, "string", ""));
        }

        // Query Params
        if (search !== undefined) {
            requestContext.setQueryParam("search", ObjectSerializer.serialize(search, "string", ""));
        }

        // Query Params
        if (offsetToken !== undefined) {
            requestContext.setQueryParam("offsetToken", ObjectSerializer.serialize(offsetToken, "string", ""));
        }

        // Query Params
        if (pageSize !== undefined) {
            requestContext.setQueryParam("pageSize", ObjectSerializer.serialize(pageSize, "number", ""));
        }


        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["APIKeyAuth"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * Fetch full details of a single co-sell referral, including partner-specific fields, current Suger unified status, stage, sync history, and linked CRM record.  Cloud co-sell referrals (AWS / AZURE / GCP) only: a SUGER referral answers 400 naming the AI service operation GetSugerCosellReferral, which serves it.  An AWS referral also carries its AWS ACE scores: the engagement score at `info.aceOpportunityV2.Insights.EngagementScore` (High, Medium, Low), the opportunity quality score at `info.aceOpportunityV2.Insights.OpportunityQuality.Score` (0-100) and its trend at `info.aceOpportunityV2.Insights.OpportunityQuality.Trend`. They are absent until AWS has scored the opportunity.  Use this when: user wants to inspect one specific referral (after listing or by ID).
     * Get a co-sell referral by ID
     * @param orgId Organization ID
     * @param referralId Cosell Referral ID
     */
    public async getCosellReferral(orgId: string, referralId: string, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("CosellApi", "getCosellReferral", "orgId");
        }


        // verify required parameter 'referralId' is not null or undefined
        if (referralId === null || referralId === undefined) {
            throw new RequiredError("CosellApi", "getCosellReferral", "referralId");
        }


        // Path Params
        const localVarPath = '/org/{orgId}/cosell/referral/{referralId}'
            .replace('{' + 'orgId' + '}', encodeURIComponent(String(orgId)))
            .replace('{' + 'referralId' + '}', encodeURIComponent(String(referralId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.GET);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")


        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["APIKeyAuth"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * Fetch full details of a single co-sell lead, including the invitation and (once accepted) the full lead context: customer, interactions, AI readiness insights, qualification status, and any conversion links to the resulting opportunity/referral. The customer block carries the company name and the contact AWS supplied with the invitation — name, title, email and phone where present — alongside the project description and expected spend.
     * Get a co-sell lead by ID
     * @param orgId Organization ID
     * @param leadId Co-sell Lead ID
     */
    public async getLead(orgId: string, leadId: string, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("CosellApi", "getLead", "orgId");
        }


        // verify required parameter 'leadId' is not null or undefined
        if (leadId === null || leadId === undefined) {
            throw new RequiredError("CosellApi", "getLead", "leadId");
        }


        // Path Params
        const localVarPath = '/org/{orgId}/cosell/lead/{leadId}'
            .replace('{' + 'orgId' + '}', encodeURIComponent(String(orgId)))
            .replace('{' + 'leadId' + '}', encodeURIComponent(String(leadId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.GET);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")


        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["APIKeyAuth"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * Look up partner-side contacts (AWS / AZURE / GCP partner reps) associated with a buyer company, identified by its primary email domain (e.g. \"example.com\"). Each contact comes back with a per-partner count of historical referrals, so the caller can identify counterparts by referral volume.  Use this when: user is drafting a co-sell referral and needs to pick which partner contact to assign, or wants to see \"who at AWS / Azure / GCP have we worked with for this company before\".  Here \"partner\" means the cloud provider, and the domain you pass is the CUSTOMER\'s. For the people at a company in your own partner program, use GetPrmPartnerContacts, which takes a partnership id. Standing Partner Development Managers are left out of these results, since they are not tied to a particular deal.
     * List known partner contacts for a buyer company
     * @param orgId Organization ID
     * @param companyDomain Domain of the buyer company to look up
     */
    public async getPartnerContacts(orgId: string, companyDomain: string, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("CosellApi", "getPartnerContacts", "orgId");
        }


        // verify required parameter 'companyDomain' is not null or undefined
        if (companyDomain === null || companyDomain === undefined) {
            throw new RequiredError("CosellApi", "getPartnerContacts", "companyDomain");
        }


        // Path Params
        const localVarPath = '/org/{orgId}/cosell/partner_contact'
            .replace('{' + 'orgId' + '}', encodeURIComponent(String(orgId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.GET);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")

        // Query Params
        if (companyDomain !== undefined) {
            requestContext.setQueryParam("companyDomain", ObjectSerializer.serialize(companyDomain, "string", ""));
        }


        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["APIKeyAuth"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * Ask AWS Partner Central which funding programs this co-sell referral qualifies for. Returns the funding overview — the agent\'s own assessment, which states plainly when no funding matches and what to do next — together with the other funding cards this deal qualifies for, each with the triggerId to request it. Those are listed, not run: every card is a separate call to the AWS agent, so ask for one by passing triggerId. Amounts in the text are estimates and eligibility assessments, not approvals; requesting the money is a separate funding application. A triggerId must be the funding overview or one of availableCards. When AWS has not answered within about 25 seconds the result has pending true and no content: the answer is still being generated, so call again in about a minute — that call returns the answer, or the error if AWS failed. Requires the organization to have connected the AWS Partner Central agent integration, and the referral to be an AWS referral already synced to ACE.
     * Get a referral\'s AWS funding recommendation
     * @param orgId Organization ID
     * @param referralId Co-sell Referral ID
     * @param triggerId Funding card to run, from availableCards; defaults to the funding overview
     */
    public async getReferralFundingRecommendation(orgId: string, referralId: string, triggerId?: string, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("CosellApi", "getReferralFundingRecommendation", "orgId");
        }


        // verify required parameter 'referralId' is not null or undefined
        if (referralId === null || referralId === undefined) {
            throw new RequiredError("CosellApi", "getReferralFundingRecommendation", "referralId");
        }



        // Path Params
        const localVarPath = '/org/{orgId}/cosell/referral/{referralId}/fundingRecommendation'
            .replace('{' + 'orgId' + '}', encodeURIComponent(String(orgId)))
            .replace('{' + 'referralId' + '}', encodeURIComponent(String(referralId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.GET);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")

        // Query Params
        if (triggerId !== undefined) {
            requestContext.setQueryParam("triggerId", ObjectSerializer.serialize(triggerId, "string", ""));
        }


        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["APIKeyAuth"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * List co-sell referrals under the organization with pagination, filters, and sort.  Covers both inbound (received from a partner) and outbound (shared by us). Use the `q` filter expression to scope by `partner` (AWS / AZURE / GCP), `status`, `stage`, time range, etc.  Lists cloud co-sell referrals (AWS / AZURE / GCP) only. Referrals shared with a partner company through Suger (partner SUGER) are not returned here: the AI service operation ListAllCosellReferrals lists every partner\'s referrals, SUGER included.  Legal Suger unified status values (DB enum, UPPER_SNAKE_CASE): DRAFT, PENDING_CREATE, CREATE_FAILED, UPDATE_FAILED, IN_REVIEW, PENDING_ACCEPTANCE, ACTION_REQUIRED, ACTIVE, EXPIRED, CLOSED_WON, CLOSED_LOST, CLOSED_ERROR, REJECTED. (DELETED rows are filtered out server-side.)  Filter example (qs=lisp, the default): `q=(and (= partner \"AWS\") (= status \"IN_REVIEW\"))`.  The equality operator is `=`, not `eq`; an unsupported operator is rejected with 400 \"invalid operator\". Others: `!=`, `>`, `>=`, `<`, `<=`, `in`, `not_in`, `like`, `ilike`, `is_null`, `is_not_null`, `between`, `contains`, `starts_with`, `ends_with`, combined with `and` / `or` / `not`. An unrecognised field name is rejected with \"field <name> not found\". `in` and `not_in` take the values as separate arguments with no brackets: `(in status \"ACTIVE\" \"IN_REVIEW\" \"ACTION_REQUIRED\")`. A bracketed list such as `(in status [\"ACTIVE\" \"IN_REVIEW\"])` is read as `[ACTIVE`, `IN_REVIEW` and `]`, so the first value silently never matches.  JSON paths: `info.<path>` and `metaInfo.<path>` filter inside those documents; a path the schema does not have is rejected with 400. The Co-sell Agent\'s state is `metaInfo.partnerOps`: `(= metaInfo.partnerOps.statusCode \"UPDATE_PROPOSED\")`, `(in metaInfo.partnerOps.statusCode \"NEEDS_NEXT_STEP\" \"NEEDS_CONTACT\")`, a proposal waiting for a person `(is_not_null metaInfo.partnerOps.proposal)`, rejected since a date `(> metaInfo.partnerOps.lastRejection.at \"2026-09-22T00:00:00Z\")` (RFC 3339, UTC), never worked by the agent `(is_null metaInfo.partnerOps)`. Status codes: UPDATE_PROPOSED, UPDATED, REJECTED, NEEDS_NEXT_STEP, NEEDS_CONTACT, NEEDS_ADDRESS, NEEDS_OTHER, DUPLICATE_FOUND, BLOCKED_SENSITIVE, BLOCKED_PAYLOAD, UPDATE_FAILED, CREATE_FAILED.  Use `fields` to return only the columns and JSON paths you need, e.g. `fields=id,name,status,info.aceOpportunityV2.Insights.OpportunityQuality.Score,metaInfo.partnerOps`.  AWS ACE scores: AWS referrals synced from AWS Partner Central carry the AWS engagement score at `info.aceOpportunityV2.Insights.EngagementScore` (High, Medium, Low), the opportunity quality score at `info.aceOpportunityV2.Insights.OpportunityQuality.Score` (0-100) and its trend at `info.aceOpportunityV2.Insights.OpportunityQuality.Trend` (Improving, Declining, No Change). Filter on them with `engagement_score` (repeat it for several values, e.g. `engagement_score=High&engagement_score=Medium`) and `quality_score_min` (inclusive). Both combine with `q` using AND. A referral AWS has not scored never matches a score filter. Azure and GCP referrals have no such scores.  Use this when: user wants to browse, search, or filter existing co-sell referrals, including by AWS engagement score or quality score.
     * List co-sell referrals (inbound + outbound)
     * @param orgId Organization ID
     * @param pageSize Number of items per page (default 10, max 100)
     * @param pageNumber Page number (default 1)
     * @param qs Query style: \&#39;json\&#39; or \&#39;lisp\&#39; (default \&#39;lisp\&#39;)
     * @param q Filter expression in the format specified by qs param
     * @param ss Sort style: \&#39;json\&#39; or \&#39;simple\&#39; (default \&#39;simple\&#39;)
     * @param s Sort expression in the format specified by ss param
     * @param fields Comma-separated columns and JSON paths to return (default all), e.g. id,name,status,metaInfo.partnerOps
     * @param engagementScore Keep AWS referrals whose ACE engagement score is one of these values
     * @param qualityScoreMin Keep AWS referrals whose ACE opportunity quality score is at least this value (0-100)
     */
    public async listCosellReferrals(orgId: string, pageSize?: number, pageNumber?: number, qs?: string, q?: string, ss?: string, s?: string, fields?: string, engagementScore?: Array<'High' | 'Medium' | 'Low'>, qualityScoreMin?: number, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("CosellApi", "listCosellReferrals", "orgId");
        }











        // Path Params
        const localVarPath = '/org/{orgId}/cosell/referral'
            .replace('{' + 'orgId' + '}', encodeURIComponent(String(orgId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.GET);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")

        // Query Params
        if (pageSize !== undefined) {
            requestContext.setQueryParam("page_size", ObjectSerializer.serialize(pageSize, "number", ""));
        }

        // Query Params
        if (pageNumber !== undefined) {
            requestContext.setQueryParam("page_number", ObjectSerializer.serialize(pageNumber, "number", ""));
        }

        // Query Params
        if (qs !== undefined) {
            requestContext.setQueryParam("qs", ObjectSerializer.serialize(qs, "string", ""));
        }

        // Query Params
        if (q !== undefined) {
            requestContext.setQueryParam("q", ObjectSerializer.serialize(q, "string", ""));
        }

        // Query Params
        if (ss !== undefined) {
            requestContext.setQueryParam("ss", ObjectSerializer.serialize(ss, "string", ""));
        }

        // Query Params
        if (s !== undefined) {
            requestContext.setQueryParam("s", ObjectSerializer.serialize(s, "string", ""));
        }

        // Query Params
        if (fields !== undefined) {
            requestContext.setQueryParam("fields", ObjectSerializer.serialize(fields, "string", ""));
        }

        // Query Params
        if (engagementScore !== undefined) {
            const serializedParams = ObjectSerializer.serialize(engagementScore, "Array<'High' | 'Medium' | 'Low'>", "");
            for (const serializedParam of serializedParams) {
                requestContext.appendQueryParam("engagement_score", serializedParam);
            }
        }

        // Query Params
        if (qualityScoreMin !== undefined) {
            requestContext.setQueryParam("quality_score_min", ObjectSerializer.serialize(qualityScoreMin, "number", ""));
        }


        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["APIKeyAuth"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * List AWS Partner Central co-sell leads for the organization. A lead is an early, inbound-only stage that precedes a co-sell opportunity (referral): AWS sends a lead as an engagement invitation that the partner accepts, qualifies, and can convert into an opportunity. Each lead carries the company name, invitation status, qualification status, the derived unified status, the expiration date, and the time it was received. invitationStatus=PENDING returns the invitations nobody has accepted yet. The two Console views (Lead Invitations vs Leads) are filters over this one list: filter by invitationStatus (PENDING / ACCEPTED / REJECTED / EXPIRED), by qualificationStatus (the free-text funnel value, e.g. Open / Research / Qualified / Disqualified), or by the derived unified status.
     * List co-sell leads
     * @param orgId Organization ID
     * @param invitationStatus Filter by invitation status: PENDING, ACCEPTED, REJECTED, EXPIRED
     * @param qualificationStatus Filter by qualification status (free text, e.g. Open, Research, Qualified, Disqualified)
     * @param status Filter by derived unified status
     * @param salesforceOpportunityId Filter by the linked Salesforce Opportunity id (used by the Salesforce app\&#39;s Opportunity-related lead panel)
     * @param salesforceAccountId Filter by Salesforce Account: matches either the Account a lead was enriched FROM or the Account it is linked TO through CRM linkage. Used by the widget\&#39;s Leads section on an Account or an Opportunity.
     * @param hubspotCompanyId Filter by the HubSpot Company a lead was enriched FROM. With hubspotDealId, matches either — the HubSpot deal card\&#39;s leads.
     * @param hubspotDealId Filter by the HubSpot Deal a lead is linked TO. With hubspotCompanyId, matches either.
     * @param offset Pagination offset (default 0)
     * @param limit Page size, 1-200 (default 50)
     */
    public async listLeads(orgId: string, invitationStatus?: string, qualificationStatus?: string, status?: string, salesforceOpportunityId?: string, salesforceAccountId?: string, hubspotCompanyId?: string, hubspotDealId?: string, offset?: number, limit?: number, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("CosellApi", "listLeads", "orgId");
        }











        // Path Params
        const localVarPath = '/org/{orgId}/cosell/lead'
            .replace('{' + 'orgId' + '}', encodeURIComponent(String(orgId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.GET);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")

        // Query Params
        if (invitationStatus !== undefined) {
            requestContext.setQueryParam("invitationStatus", ObjectSerializer.serialize(invitationStatus, "string", ""));
        }

        // Query Params
        if (qualificationStatus !== undefined) {
            requestContext.setQueryParam("qualificationStatus", ObjectSerializer.serialize(qualificationStatus, "string", ""));
        }

        // Query Params
        if (status !== undefined) {
            requestContext.setQueryParam("status", ObjectSerializer.serialize(status, "string", ""));
        }

        // Query Params
        if (salesforceOpportunityId !== undefined) {
            requestContext.setQueryParam("salesforceOpportunityId", ObjectSerializer.serialize(salesforceOpportunityId, "string", ""));
        }

        // Query Params
        if (salesforceAccountId !== undefined) {
            requestContext.setQueryParam("salesforceAccountId", ObjectSerializer.serialize(salesforceAccountId, "string", ""));
        }

        // Query Params
        if (hubspotCompanyId !== undefined) {
            requestContext.setQueryParam("hubspotCompanyId", ObjectSerializer.serialize(hubspotCompanyId, "string", ""));
        }

        // Query Params
        if (hubspotDealId !== undefined) {
            requestContext.setQueryParam("hubspotDealId", ObjectSerializer.serialize(hubspotDealId, "string", ""));
        }

        // Query Params
        if (offset !== undefined) {
            requestContext.setQueryParam("offset", ObjectSerializer.serialize(offset, "number", ""));
        }

        // Query Params
        if (limit !== undefined) {
            requestContext.setQueryParam("limit", ObjectSerializer.serialize(limit, "number", ""));
        }


        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["APIKeyAuth"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * Predict the AWS opportunity quality score (0-100) for a not-yet-submitted AWS co-sell opportunity draft. Runs a deterministic gate (placeholder/empty/product-pitch business problem) that caps the score at 0, then an LLM rubric that returns the predicted score, band, per-dimension breakdown, and prioritized fixes. Use it to show sellers how to improve a referral before submitting. It creates and modifies no referral and writes nothing to the CRM. It does invoke a language model and record AI usage for the organization, so run it when the seller asks how to improve a draft; it is not needed after every edit.  Scope: AWS only. There is no equivalent score for AZURE or GCP opportunities.  How this differs from ValidateReferral: ValidateReferral checks whether the required fields are present and well-formed, and reports same-titled open opportunities. This operation judges how good the narrative content is and returns per-dimension guidance on improving it. Run both before creating an AWS referral.
     * predict AWS opportunity quality score
     * @param orgId Organization ID
     * @param data AWS ACE opportunity draft to score
     */
    public async predictReferralQualityScore(orgId: string, data: StructsPredictQualityScoreRequest, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("CosellApi", "predictReferralQualityScore", "orgId");
        }


        // verify required parameter 'data' is not null or undefined
        if (data === null || data === undefined) {
            throw new RequiredError("CosellApi", "predictReferralQualityScore", "data");
        }


        // Path Params
        const localVarPath = '/org/{orgId}/cosell/referral/predict-quality-score'
            .replace('{' + 'orgId' + '}', encodeURIComponent(String(orgId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.POST);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")


        // Body Params
        const contentType = ObjectSerializer.getPreferredMediaType([
            "application/json"
        ]);
        requestContext.setHeaderParam("Content-Type", contentType);
        const serializedBody = ObjectSerializer.stringify(
            ObjectSerializer.serialize(data, "StructsPredictQualityScoreRequest", ""),
            contentType
        );
        requestContext.setBody(serializedBody);

        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["APIKeyAuth"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * Stage a proposed change to an AWS co-sell referral, or record an outcome that needs a person, without changing the referral. The proposal is stored on the referral\'s metaInfo.partnerOps and shown to the seller on the referral page, where a person approves or rejects it. Use this in Review mode, or when an AWS rep is working the deal: send statusCode UPDATE_PROPOSED with the changed ACE opportunity fields in changes, shaped like the info.aceOpportunityV2 part of a merge=true UpdateCosellReferral body. When a fact needed for the change is missing, send NEEDS_NEXT_STEP, NEEDS_CONTACT, NEEDS_ADDRESS or NEEDS_OTHER with a reason and no changes; DUPLICATE_FOUND, BLOCKED_SENSITIVE and BLOCKED_PAYLOAD record those outcomes the same way. A new proposal replaces one already waiting.  A proposed change must meet the rules an AI agent update meets: the referral is ACTIVE, IN_REVIEW, ACTION_REQUIRED or UPDATE_FAILED and stays open, no field that has a value is blanked, and the new text carries no other cloud\'s name, email address, phone number, pricing or discount term. A refused proposal returns 400 and stores nothing.  A proposed change sent by one of the Co-sell Agent\'s own runs (one carrying runId) is one of its tries on the referral, and is also refused with 400 (a skip, not a failure) while an update applied to the referral waits on AWS\'s re-score -- until AWS changes the score or co-sell motion, or 48 hours after it was applied -- and after 3 tries with the same skill, until a person resets them. A proposal with no runId -- one a person asks for through chat or another MCP client -- is recorded but spends none of the agent\'s tries and is held to neither rule. A proposed change keeps only the fields whose value differs from the referral\'s (text compared ignoring case and spacing, lists in any order); when none is left nothing is stored and the call returns 200 with the unchanged state and a note starting \"no change\". A proposal whose predictedScore is lower than AWS\'s current score is not stored: the call returns 200 with the unchanged state and a note saying why. Every proposal and outcome is also recorded in the referral\'s metaInfo.partnerOpsRuns, which keeps the last 10.  To propose filing an AWS MPOPP funding application for the referral\'s deal, send kind fund-request with statusCode UPDATE_PROPOSED and the application in fundRequest.awsBenefitApplication, naming this referral\'s ACE opportunity in its AssociatedResources as an ARN (info.aceOpportunityV2.Arn; a bare id is refused), with the wallet\'s allocation ARN from ListFundingBenefits, and the alliance contact in PartnerContacts. Suger fills the deal\'s facts itself from the private offer the opportunity links, the opportunity and the wallet, replacing what the caller sent: the buyer AWS account, OfferId, ProductId, TotalContractValue, the credit (2% of the total contract value for new business, 1% for a renewal, as one code), Programs, FulfillmentTypes, Template, Program, ProjectType, CustomerConsidering, the customer\'s country and state, Name, ActivityName, BusinessDescription and fundRequest.summary; it is refused with 400 when the offer is not in Suger or names no buyer account. On a deal over $1M the credit is prefilled at 1%, creditConfirmationRequired is set, and the request never files itself: the approver confirms the amount. It waits in metaInfo.partnerOps.fundRequest, beside any referral change waiting in proposal, and replaces only an earlier fund request. Approving it files the application as the approver. It is refused with 400 when the opportunity already has a funding application in any status (drafts included), when the program is not MPOPP:Activate or MPOPP:Grow, or when the payload fails validation. It is also refused with 400 on fundRequest.awsBenefitApplication.BenefitApplicationDetails.OfferId, storing and filing nothing, unless the offer\'s AWS agreement, as Suger synced it, is active today: one that ended, was cancelled or is in another status says so and names the buyer\'s active renewal offer for the same product, or says there is no AWS renewal; one that has not started names its start date; for one of the Co-sell Agent\'s own runs, either refusal also sets metaInfo.partnerOps.retryAfterBySkill.mpopp-funding (to the start date, or a week on for an agreement that is over) and records a SKIPPED_NO_CHANGE run, spending no try. An offer Suger holds no agreement for is refused as well; the closed-deal, blank-field, never-share, 24-hour CRM-edit and re-score rules above apply only to referral changes, while the 3-tries-per-skill limit applies to both.
     * propose an AWS referral update for a person to approve
     * @param orgId Organization ID
     * @param referralId Referral ID
     * @param data The proposal or outcome
     */
    public async proposeCosellReferralUpdate(orgId: string, referralId: string, data: ProposeCosellReferralUpdateRequest, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("CosellApi", "proposeCosellReferralUpdate", "orgId");
        }


        // verify required parameter 'referralId' is not null or undefined
        if (referralId === null || referralId === undefined) {
            throw new RequiredError("CosellApi", "proposeCosellReferralUpdate", "referralId");
        }


        // verify required parameter 'data' is not null or undefined
        if (data === null || data === undefined) {
            throw new RequiredError("CosellApi", "proposeCosellReferralUpdate", "data");
        }


        // Path Params
        const localVarPath = '/org/{orgId}/cosell/referral/{referralId}/agentProposal'
            .replace('{' + 'orgId' + '}', encodeURIComponent(String(orgId)))
            .replace('{' + 'referralId' + '}', encodeURIComponent(String(referralId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.PUT);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")


        // Body Params
        const contentType = ObjectSerializer.getPreferredMediaType([
            "application/json"
        ]);
        requestContext.setHeaderParam("Content-Type", contentType);
        const serializedBody = ObjectSerializer.stringify(
            ObjectSerializer.serialize(data, "ProposeCosellReferralUpdateRequest", ""),
            contentType
        );
        requestContext.setBody(serializedBody);

        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["APIKeyAuth"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * Search the org\'s connected AWS partners by name. Returns matching partner connections — each item has `id`, `name`, and `awsAccountId` — usable as `partnerId` when creating an outbound AWS co-sell referral.  AWS-only. For Azure / GCP, partner selection happens through different mechanisms.  Use this when: user is drafting an AWS co-sell referral and needs to pick which connected partner to share with.
     * Search AWS connected partners by name
     * @param orgId Organization ID
     * @param query Search query (partner name)
     * @param limit Maximum results (default 20, max 100)
     */
    public async searchPartnerConnections(orgId: string, query: string, limit?: number, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("CosellApi", "searchPartnerConnections", "orgId");
        }


        // verify required parameter 'query' is not null or undefined
        if (query === null || query === undefined) {
            throw new RequiredError("CosellApi", "searchPartnerConnections", "query");
        }



        // Path Params
        const localVarPath = '/org/{orgId}/cosell/partner/AWS/searchPartner'
            .replace('{' + 'orgId' + '}', encodeURIComponent(String(orgId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.POST);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")

        // Query Params
        if (query !== undefined) {
            requestContext.setQueryParam("query", ObjectSerializer.serialize(query, "string", ""));
        }

        // Query Params
        if (limit !== undefined) {
            requestContext.setQueryParam("limit", ObjectSerializer.serialize(limit, "number", ""));
        }


        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * Trigger a one-way sync for a specific referral. Controlled by `direction`: - OUTBOUND: CRM -> Suger -> Partner (push local changes to the cloud partner) - INBOUND (default): Partner -> Suger -> CRM (pull partner-side updates into Suger and CRM)  This is the primary way to push a Suger-side edit to the partner after calling UpdateCosellReferral, and to refresh Suger with the partner\'s latest stage/status for an inbound referral.  Side effect: for AWS / Azure / GCP, calls the partner API (AWS ACE / Azure Partner Center / GCP) and writes back to Suger DB + linked CRM record (Salesforce / HubSpot / Dynamics 365).  ORACLE (Oracle CCE): INBOUND re-reads the engagement from Oracle. OUTBOUND maps the linked Salesforce opportunity through the org\'s SALESFORCE -> ORACLE field mapping and, when it yields `outcome` WON or LOST on an engagement the partner accepted, reports that deal outcome to Oracle once; read `info.oracleCceOutcome.state` (PENDING, then CONFIRMED, CONFLICT or FAILED). When the mapping yields `contacts` (partner sales reps, e.g. from the Opportunity Owner), the reps Oracle does not have are appended; read `info.oracleCcePartnerContactsWrite.state`. Without a saved SALESFORCE -> ORACLE mapping, or a linked opportunity, OUTBOUND answers 400.  Cloud referrals (AWS / AZURE / GCP / ORACLE) only: a SUGER referral answers 400 naming the AI service operation SyncSugerCosellReferral, which synchronizes its linked CRM record.  Use this when: user wants to \"submit\", \"push\", \"refresh\", or \"sync\" one referral.
     * Sync a single co-sell referral with the partner / CRM
     * @param orgId Organization ID
     * @param referralId Cosell Referral ID
     * @param direction Sync direction: INBOUND or OUTBOUND (default INBOUND)
     */
    public async syncSingleReferral(orgId: string, referralId: string, direction?: string, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("CosellApi", "syncSingleReferral", "orgId");
        }


        // verify required parameter 'referralId' is not null or undefined
        if (referralId === null || referralId === undefined) {
            throw new RequiredError("CosellApi", "syncSingleReferral", "referralId");
        }



        // Path Params
        const localVarPath = '/org/{orgId}/cosell/referral/{referralId}/sync'
            .replace('{' + 'orgId' + '}', encodeURIComponent(String(orgId)))
            .replace('{' + 'referralId' + '}', encodeURIComponent(String(referralId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.POST);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")

        // Query Params
        if (direction !== undefined) {
            requestContext.setQueryParam("direction", ObjectSerializer.serialize(direction, "string", ""));
        }


        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["APIKeyAuth"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * Update fields of an existing co-sell referral. Used primarily for business field edits (amount, close date, contacts, etc.). Supports AWS / AZURE / GCP. A SUGER referral (shared with a partner company through Suger) is updated by the AI service operation UpdateSugerCosellReferral; this operation answers 400 naming it.  Send only the fields being changed (for AWS and AZURE this requires `merge=true`, see Partial updates below).  Legal Suger unified status values (DB enum, UPPER_SNAKE_CASE): DRAFT, PENDING_CREATE, CREATE_FAILED, UPDATE_FAILED, IN_REVIEW, PENDING_ACCEPTANCE, ACTION_REQUIRED, ACTIVE, EXPIRED, CLOSED_WON, CLOSED_LOST, CLOSED_ERROR, REJECTED.  IMPORTANT: do not use this to fix a CREATE_FAILED referral (AWS/AZURE/GCP) -- it was never accepted by the partner, so there is nothing to update, and resubmitting has different validation rules than editing an existing one. Fetch the referral with GetCosellReferral and resubmit it by calling CreateCosellReferral again with the same `id`. For AWS this call is rejected with a 400 naming that fix.  IMPORTANT: For AWS the unified `status` is recomputed server-side from `info.aceOpportunityV2.lifeCycle`; passing a top-level `status` is not the way to drive state transitions. Instead, edit the partner-specific lifecycle fields and let the server derive `status`.  For AWS inbound referrals, sending a body with `info.aceEngagementInvitation` (and no `info.aceOpportunityV2`) triggers the accept/reject engagement-invitation flow.  For AWS / AZURE / GCP, a successful update pushes the change to the cloud partner by itself (the outbound sync starts automatically); do not call SyncSingleReferral afterwards. The one exception: when the org\'s referral approval process is on and the referral is not yet approved or submitted, the update is saved as a draft and nothing is sent until it is approved. Content updates to a CLOSED_WON / Launched or CLOSED_LOST AWS referral are accepted but not sent. A 200 means the change is saved, not that the partner accepted it: the response\'s `workflowID` is that push, so poll GetOperationV2 with it (URL-encoded) until its status leaves Running. Completed means the partner took the change; Failed means it refused, and the partner\'s reason is added to the referral\'s `errorMessages`.  Partial updates (AWS and AZURE): pass `merge=true` and send only the fields you are changing, plus `\"partner\"` (`AWS` or `AZURE`), which is always required. The body is merged onto the stored referral: a field you omit keeps its stored value, a field you send replaces it, and an explicit `null` clears it. Objects merge key by key; lists (contacts, solutions) are replaced whole, so send the complete list when you change one. `info.aceOpportunityV2.lifeCycle.reviewStatus` and `.stage` are the exception to the null rule: they cannot be cleared, and sending them as `null` keeps the stored value and does not empty them — the referral\'s status is derived from the review status, and an empty review status maps to `DELETED`. Sending the same field under two spellings (e.g. `lifeCycle` and `LifeCycle`) is rejected with 400. Merging covers the referral\'s top-level fields and the partner\'s own `info` sub-document (`info.aceOpportunityV2` for AWS, `info.microsoftReferralSet.self` for AZURE); other `info` sub-documents such as `aceEngagementInvitation` are not preserved by an update. `merge=true` is rejected with 400 when combined with `isLinkageUpdate=true`, and for engagement invitation accept/reject — send the full referral body for those. Without `merge=true` the body replaces the referral\'s stored content, so every field must be sent. AI agents and MCP clients should always use `merge=true`. An AI agent -- an org OAuth app token through the Suger MCP server -- cannot update AZURE referrals at all (see AZURE updates below). For AWS, an AI agent\'s update keeps only the opportunity fields whose value differs from the stored one (text compared ignoring case and spacing, lists in any order); when none is left nothing is saved and the call returns 200 with no body.  An AWS referral that AWS is still reviewing (status IN_REVIEW, `lifeCycle.reviewStatus` `Submitted` or `In review`) cannot be edited at all. The update is refused before anything is sent to ACE and before anything is written: the call returns 500 and its message ends with `cannot update opportunity, status: <reviewStatus>`, and the stored referral is left exactly as it was -- its status stays IN_REVIEW and nothing is added to `errorMessages`. Wait for the review to reach Approved or Action Required, then retry.  AZURE updates are refused for AI agents (an org OAuth client calling through the Suger MCP): the call returns 400 `AI agents cannot update AZURE referrals` with or without `merge=true`, because the AI-agent write rules exist for AWS only. A person using the Suger MCP with their own login is not affected.  AZURE updates: with `merge=true`, send only what changes under `info.microsoftReferralSet.self` (e.g. `{\"partner\":\"AZURE\",\"info\":{\"microsoftReferralSet\":{\"self\":{\"details\":{\"notes\":\"...\"}}}}}`); everything else keeps its stored value, including `status`, `substatus`, `salesStage`, `direction`, `customerProfile`, `consent` and the CRM links. The update does not change the unified `status` itself: it follows once the outbound sync has pushed the change to Partner Center. Without `merge=true` the body replaces: fetch the referral with GetCosellReferral, edit `info.microsoftReferralSet.self`, and send the whole referral back with `partner` AZURE. Either way, read-only fields (including `id`, `engagementId`, `type`, `eTag`, `organizationId`, `mpnId`, `expirationDateTime` and timestamps) keep their stored values whatever you send. `name`, `details`, `details.requirements`, `team` and `target` cannot be removed (400, including an explicit `null` with `merge=true`). In a full-replace body, `status`, `substatus` and `salesStage` must be echoed or the update is rejected -- a stored `salesStage` with none sent back fails as `Invalid sales stage \'\'`. `registrations` are preserved. `details.requirements` itself cannot be removed, but the `additionalRequirements.attributes` under it can: omit them and the solution area, conversation and marketplace intent are cleared without an error. Everything else a full-replace body omits is dropped: `customerProfile`, `consent` and `details.notes` are emptied, and the top-level CRM links (`salesforceOpportunityId`, `salesforceAccountId`, `salesforceReferralId`, `hubspotDealId`, `dynamics365OpportunityId`) are cleared. `direction`, `externalReferenceId` (your CRM cross-reference in Partner Center), `inviteContext` (the Microsoft assistance request on a co-sell), `qualification`, `campaignId` and `statusReason` are dropped too. Echo `direction` back exactly as the read returned it, Outgoing or Incoming -- the unified status is derived from it. That list is illustrative, not exhaustive: send back the body GetCosellReferral returned with your edit applied; do not assemble a minimal one. Note that the note field is `details.notes`; there is no `self.notes`, and a value sent there is silently discarded. Microsoft\'s copy of a co-sell (`info.microsoftReferralSet.connected`) is never changed by an update.  ORACLE referrals (Oracle CCE) mirror Oracle\'s engagement and cannot be edited. The only accepted update is the partner\'s irreversible accept or decline, sent as `info.oracleCceDecision` on a referral in `PENDING_ACCEPTANCE`: `{\"partner\":\"ORACLE\",\"info\":{\"oracleCceDecision\":{\"decision\":\"ACCEPT\",\"salesReps\":[{\"name\":\"...\",\"email\":\"...\",\"phone\":\"+1 415 555 0100\",\"primary\":true}]}}}` (at least one rep, exactly one primary, phone 7-15 digits after removing spaces, dashes, dots, brackets and a leading +) or `{\"partner\":\"ORACLE\",\"info\":{\"oracleCceDecision\":{\"decision\":\"DECLINE\",\"reason\":\"...\"}}}`. Every other field in the body is ignored. 200 means Suger accepted the request, not that Oracle has; read `info.oracleCceDecision.state` (PENDING, then CONFIRMED, CONFLICT or FAILED) with GetCosellReferral. A decision already pending or confirmed, or a referral that is not pending acceptance, returns 409; a FAILED decision may be submitted again. Once Oracle shows the engagement accepted, the partner can report the deal outcome by hand with `{\"partner\":\"ORACLE\",\"info\":{\"oracleCceOutcome\":{\"outcome\":\"WON\",\"notes\":\"...\"}}}` (WON or LOST, notes optional, at most 4000 characters); read `info.oracleCceOutcome.state` (PENDING, then CONFIRMED, CONFLICT or FAILED). An outcome is reported once: one already pending or settled, or an engagement Oracle does not show accepted, returns 409; a FAILED outcome may be submitted again. To add partner sales reps to an accepted engagement, send the reps wanted as `{\"partner\":\"ORACLE\",\"info\":{\"oracleCceEngagement\":{\"contacts\":[{\"contactType\":\"PARTNER_SALES_REP\",\"name\":\"...\",\"email\":\"...\",\"phone\":\"+1 415 555 0100\",\"primaryFlag\":true}]}}}`: Oracle can only append, so Suger sends just the reps (matched by email) Oracle does not have, and a rep marked primary that Oracle has but not as primary is appended again as primary; reps Oracle has that the list lacks, and other contact types, are left alone. At most one primary; each rep sent needs a name, a valid email and a phone of 7-15 digits; nothing new returns 400. Read `info.oracleCcePartnerContactsWrite.state` (PENDING, then CONFIRMED or FAILED); a write still pending, or an engagement Oracle does not show accepted, returns 409. Send only one of `oracleCceDecision`, `oracleCceOutcome` and `oracleCceEngagement.contacts`. When the referral approval process holds an outbound ORACLE referral as a DRAFT, an approver declines it or asks for changes with `{\"partner\":\"ORACLE\",\"approvalInfo\":{\"approvalStatus\":\"Declined\",\"message\":\"...\"}}` (or `\"Action Required\"`); the draft stays a DRAFT and nothing is sent to Oracle. Any other referral returns 400. `merge=true` returns 400, and AI agents cannot accept, decline, report an outcome or add sales reps (400).  Use this when: user wants to edit a cloud referral\'s fields, progress an AWS inbound referral via invitation accept/reject, or accept/decline an Oracle CCE referral.
     * Update a co-sell referral (incl. status / stage transitions)
     * @param orgId Organization ID
     * @param referralId Cosell Referral ID
     * @param data Cosell referral update data
     * @param isLinkageUpdate When true, persist ONLY the CRM-linkage fields (salesforceOpportunityId / salesforceAccountId / hubspotDealId / dynamics365OpportunityId) and skip the partner update validator and outbound sync. The body\&#39;s partner-opportunity content is ignored. Use this for an account/opportunity match that must link even when the referral\&#39;s partner-opp would otherwise fail validation (e.g. an AWS referral at Committed stage still carrying solution \\
     * @param merge AWS and AZURE. Merge the body onto the stored referral, so it does not replace the whole record: omitted fields keep their stored values. The body must still set partner to AWS or AZURE. AI agents (an org OAuth app token through the Suger MCP server) can merge AWS referrals only. See the endpoint description for the full merge contract, its exceptions, and the cases that return 400.
     * @param agentSkillId AI agents only, AWS: the id of the skill the update follows (e.g. referral-repair), recorded in the referral\&#39;s agent history and counted toward that skill\&#39;s 3-try limit. Ignored for other callers.
     * @param agentRunId AI agents only, AWS: the agent run the update belongs to, recorded in the referral\&#39;s agent history. Set by Suger\&#39;s own agent. Ignored for other callers.
     */
    public async updateCosellReferral(orgId: string, referralId: string, data: OrmCosellReferral, isLinkageUpdate?: boolean, merge?: boolean, agentSkillId?: string, agentRunId?: string, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("CosellApi", "updateCosellReferral", "orgId");
        }


        // verify required parameter 'referralId' is not null or undefined
        if (referralId === null || referralId === undefined) {
            throw new RequiredError("CosellApi", "updateCosellReferral", "referralId");
        }


        // verify required parameter 'data' is not null or undefined
        if (data === null || data === undefined) {
            throw new RequiredError("CosellApi", "updateCosellReferral", "data");
        }






        // Path Params
        const localVarPath = '/org/{orgId}/cosell/referral/{referralId}'
            .replace('{' + 'orgId' + '}', encodeURIComponent(String(orgId)))
            .replace('{' + 'referralId' + '}', encodeURIComponent(String(referralId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.PATCH);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")

        // Query Params
        if (isLinkageUpdate !== undefined) {
            requestContext.setQueryParam("isLinkageUpdate", ObjectSerializer.serialize(isLinkageUpdate, "boolean", ""));
        }

        // Query Params
        if (merge !== undefined) {
            requestContext.setQueryParam("merge", ObjectSerializer.serialize(merge, "boolean", ""));
        }

        // Query Params
        if (agentSkillId !== undefined) {
            requestContext.setQueryParam("agentSkillId", ObjectSerializer.serialize(agentSkillId, "string", ""));
        }

        // Query Params
        if (agentRunId !== undefined) {
            requestContext.setQueryParam("agentRunId", ObjectSerializer.serialize(agentRunId, "string", ""));
        }


        // Body Params
        const contentType = ObjectSerializer.getPreferredMediaType([
            "application/json"
        ]);
        requestContext.setHeaderParam("Content-Type", contentType);
        const serializedBody = ObjectSerializer.stringify(
            ObjectSerializer.serialize(data, "OrmCosellReferral", ""),
            contentType
        );
        requestContext.setBody(serializedBody);

        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["APIKeyAuth"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * Validate a mapped marketplace opportunity against the partner-specific schema (AWS ACE / Azure Partner Center / GCP). Returns schema violations and missing required fields WITHOUT creating or submitting anything.  Use this when: you are about to create or update a referral and want to catch missing required fields first. Runs as a pre-flight check before calling CreateCosellReferral or BatchCreateCosellReferrals.  The response also carries `duplicateOpenReferrals`: referrals already in this organization, for the same partner, whose title matches the one being validated and whose status is not yet concluded. It does not change `valid` and does not block creation — two referrals can legitimately share a title, such as a renewal or a phased project. When the list is non-empty, tell the seller which referrals matched and ask whether to continue before calling CreateCosellReferral.  `opportunity` is the bare partner object, not a whole referral: for AWS the `info.aceOpportunityV2` value, for AZURE the `info.createMicrosoftReferralRequest` value, for GCP the `info.gcpOpportunityV2` value. The verdict is stricter than CreateCosellReferral: values create fills in for you (for AZURE: country, currency, phone and marketplace intent) are reported missing here, and `normalizedOpportunity` shows the filled-in result.  When validating a change to a referral that already exists, pass its `referralId` so that referral is not reported as a duplicate of itself. Omit `referralId` for a referral that does not exist yet.
     * Dry-run validate a co-sell referral against partner schema
     * @param orgId Organization ID
     * @param body Validation request
     */
    public async validateReferral(orgId: string, body: StructsValidateReferralRequest, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("CosellApi", "validateReferral", "orgId");
        }


        // verify required parameter 'body' is not null or undefined
        if (body === null || body === undefined) {
            throw new RequiredError("CosellApi", "validateReferral", "body");
        }


        // Path Params
        const localVarPath = '/org/{orgId}/cosell/referral/validate'
            .replace('{' + 'orgId' + '}', encodeURIComponent(String(orgId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.POST);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")


        // Body Params
        const contentType = ObjectSerializer.getPreferredMediaType([
            "application/json"
        ]);
        requestContext.setHeaderParam("Content-Type", contentType);
        const serializedBody = ObjectSerializer.stringify(
            ObjectSerializer.serialize(body, "StructsValidateReferralRequest", ""),
            contentType
        );
        requestContext.setBody(serializedBody);

        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["APIKeyAuth"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

}

export class CosellApiResponseProcessor {

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to acceptLead
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async acceptLeadWithHttpInfo(response: ResponseContext): Promise<HttpInfo<OperationExecutionDetails >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: OperationExecutionDetails = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "OperationExecutionDetails", ""
            ) as OperationExecutionDetails;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Lead is not PENDING", body, response.headers);
        }
        if (isCodeInRange("404", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Lead not found", body, response.headers);
        }
        if (isCodeInRange("500", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Internal server error", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: OperationExecutionDetails = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "OperationExecutionDetails", ""
            ) as OperationExecutionDetails;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to azureInvitePartnerCollaboration
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async azureInvitePartnerCollaborationWithHttpInfo(response: ResponseContext): Promise<HttpInfo<any >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("201", response.httpStatusCode)) {
            const body: any = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "any", ""
            ) as any;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Bad request error", body, response.headers);
        }
        if (isCodeInRange("500", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Internal server error", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: any = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "any", ""
            ) as any;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to azureMicrosoftSolutionLookup
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async azureMicrosoftSolutionLookupWithHttpInfo(response: ResponseContext): Promise<HttpInfo<MicrosoftSolutionLookupResponse >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: MicrosoftSolutionLookupResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "MicrosoftSolutionLookupResponse", ""
            ) as MicrosoftSolutionLookupResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("500", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Internal server error", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: MicrosoftSolutionLookupResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "MicrosoftSolutionLookupResponse", ""
            ) as MicrosoftSolutionLookupResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to azureThirdPartySolutionLookup
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async azureThirdPartySolutionLookupWithHttpInfo(response: ResponseContext): Promise<HttpInfo<ThirdPartySolutionLookupResponse >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: ThirdPartySolutionLookupResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ThirdPartySolutionLookupResponse", ""
            ) as ThirdPartySolutionLookupResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("500", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Internal server error", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: ThirdPartySolutionLookupResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ThirdPartySolutionLookupResponse", ""
            ) as ThirdPartySolutionLookupResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to batchCreateCosellReferrals
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async batchCreateCosellReferralsWithHttpInfo(response: ResponseContext): Promise<HttpInfo<OperationExecutionDetails >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: OperationExecutionDetails = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "OperationExecutionDetails", ""
            ) as OperationExecutionDetails;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Bad request error", body, response.headers);
        }
        if (isCodeInRange("409", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "A bulk share to this cloud is already running for the organization", body, response.headers);
        }
        if (isCodeInRange("500", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Internal server error", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: OperationExecutionDetails = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "OperationExecutionDetails", ""
            ) as OperationExecutionDetails;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to batchPreviewCosellReferrals
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async batchPreviewCosellReferralsWithHttpInfo(response: ResponseContext): Promise<HttpInfo<Array<OrmCosellReferral> >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: Array<OrmCosellReferral> = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "Array<OrmCosellReferral>", ""
            ) as Array<OrmCosellReferral>;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Bad request error", body, response.headers);
        }
        if (isCodeInRange("500", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Internal server error", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: Array<OrmCosellReferral> = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "Array<OrmCosellReferral>", ""
            ) as Array<OrmCosellReferral>;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to createCosellReferral
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async createCosellReferralWithHttpInfo(response: ResponseContext): Promise<HttpInfo<OperationExecutionDetails >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: OperationExecutionDetails = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "OperationExecutionDetails", ""
            ) as OperationExecutionDetails;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Bad request error", body, response.headers);
        }
        if (isCodeInRange("404", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "An ORACLE resubmission names a referral the organization does not have", body, response.headers);
        }
        if (isCodeInRange("409", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "The id names a referral of another partner, or an ORACLE referral that already has an Oracle engagement or whose create is in progress; nothing was saved", body, response.headers);
        }
        if (isCodeInRange("429", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "An AWS create sent through the Suger MCP while 5 of the organization\&#39;s AWS creates are still in progress; nothing was saved", body, response.headers);
        }
        if (isCodeInRange("500", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Internal server error", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: OperationExecutionDetails = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "OperationExecutionDetails", ""
            ) as OperationExecutionDetails;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to getCosellDashboard
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async getCosellDashboardWithHttpInfo(response: ResponseContext): Promise<HttpInfo<CosellDashboardData >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: CosellDashboardData = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "CosellDashboardData", ""
            ) as CosellDashboardData;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("500", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Internal server error", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: CosellDashboardData = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "CosellDashboardData", ""
            ) as CosellDashboardData;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to getCosellReferral
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async getCosellReferralWithHttpInfo(response: ResponseContext): Promise<HttpInfo<OrmCosellReferral >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: OrmCosellReferral = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "OrmCosellReferral", ""
            ) as OrmCosellReferral;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "A SUGER referral: served by the AI service", body, response.headers);
        }
        if (isCodeInRange("404", response.httpStatusCode)) {
            const body: string = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "string", ""
            ) as string;
            throw new ApiException<string>(response.httpStatusCode, "Not found", body, response.headers);
        }
        if (isCodeInRange("500", response.httpStatusCode)) {
            const body: string = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "string", ""
            ) as string;
            throw new ApiException<string>(response.httpStatusCode, "Internal server error", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: OrmCosellReferral = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "OrmCosellReferral", ""
            ) as OrmCosellReferral;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to getLead
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async getLeadWithHttpInfo(response: ResponseContext): Promise<HttpInfo<OrmCosellLead >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: OrmCosellLead = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "OrmCosellLead", ""
            ) as OrmCosellLead;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("404", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Not found", body, response.headers);
        }
        if (isCodeInRange("500", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Internal server error", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: OrmCosellLead = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "OrmCosellLead", ""
            ) as OrmCosellLead;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to getPartnerContacts
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async getPartnerContactsWithHttpInfo(response: ResponseContext): Promise<HttpInfo<PartnerContactsResponse >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: PartnerContactsResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "PartnerContactsResponse", ""
            ) as PartnerContactsResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Bad request error", body, response.headers);
        }
        if (isCodeInRange("500", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Internal server error", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: PartnerContactsResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "PartnerContactsResponse", ""
            ) as PartnerContactsResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to getReferralFundingRecommendation
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async getReferralFundingRecommendationWithHttpInfo(response: ResponseContext): Promise<HttpInfo<ReferralFundingRecommendation >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: ReferralFundingRecommendation = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ReferralFundingRecommendation", ""
            ) as ReferralFundingRecommendation;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Not an AWS referral, never synced to ACE, or a triggerId this deal is not offered", body, response.headers);
        }
        if (isCodeInRange("404", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Referral not found", body, response.headers);
        }
        if (isCodeInRange("409", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "AWS Partner Central not connected for this organization", body, response.headers);
        }
        if (isCodeInRange("500", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Internal server error", body, response.headers);
        }
        if (isCodeInRange("502", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "AWS Partner Central could not answer", body, response.headers);
        }
        if (isCodeInRange("504", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "AWS Partner Central did not answer in time", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: ReferralFundingRecommendation = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ReferralFundingRecommendation", ""
            ) as ReferralFundingRecommendation;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to listCosellReferrals
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async listCosellReferralsWithHttpInfo(response: ResponseContext): Promise<HttpInfo<ListCosellReferralsResponse >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: ListCosellReferralsResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ListCosellReferralsResponse", ""
            ) as ListCosellReferralsResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const body: string = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "string", ""
            ) as string;
            throw new ApiException<string>(response.httpStatusCode, "Bad request error", body, response.headers);
        }
        if (isCodeInRange("500", response.httpStatusCode)) {
            const body: string = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "string", ""
            ) as string;
            throw new ApiException<string>(response.httpStatusCode, "Internal server error", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: ListCosellReferralsResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ListCosellReferralsResponse", ""
            ) as ListCosellReferralsResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to listLeads
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async listLeadsWithHttpInfo(response: ResponseContext): Promise<HttpInfo<Array<OrmCosellLead> >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: Array<OrmCosellLead> = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "Array<OrmCosellLead>", ""
            ) as Array<OrmCosellLead>;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("500", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Internal server error", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: Array<OrmCosellLead> = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "Array<OrmCosellLead>", ""
            ) as Array<OrmCosellLead>;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to predictReferralQualityScore
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async predictReferralQualityScoreWithHttpInfo(response: ResponseContext): Promise<HttpInfo<StructsPredictQualityScoreResponse >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: StructsPredictQualityScoreResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "StructsPredictQualityScoreResponse", ""
            ) as StructsPredictQualityScoreResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Bad request error", body, response.headers);
        }
        if (isCodeInRange("403", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "The organization\&#39;s AI policy does not allow the model", body, response.headers);
        }
        if (isCodeInRange("500", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Internal server error", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: StructsPredictQualityScoreResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "StructsPredictQualityScoreResponse", ""
            ) as StructsPredictQualityScoreResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to proposeCosellReferralUpdate
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async proposeCosellReferralUpdateWithHttpInfo(response: ResponseContext): Promise<HttpInfo<CosellAgentReferralState >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: CosellAgentReferralState = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "CosellAgentReferralState", ""
            ) as CosellAgentReferralState;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Bad request error", body, response.headers);
        }
        if (isCodeInRange("404", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Referral not found", body, response.headers);
        }
        if (isCodeInRange("500", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Internal server error", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: CosellAgentReferralState = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "CosellAgentReferralState", ""
            ) as CosellAgentReferralState;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to searchPartnerConnections
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async searchPartnerConnectionsWithHttpInfo(response: ResponseContext): Promise<HttpInfo<Array<StructsPartnerConnectionSearchResult> >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: Array<StructsPartnerConnectionSearchResult> = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "Array<StructsPartnerConnectionSearchResult>", ""
            ) as Array<StructsPartnerConnectionSearchResult>;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Bad Request", body, response.headers);
        }
        if (isCodeInRange("500", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Internal Server Error", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: Array<StructsPartnerConnectionSearchResult> = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "Array<StructsPartnerConnectionSearchResult>", ""
            ) as Array<StructsPartnerConnectionSearchResult>;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to syncSingleReferral
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async syncSingleReferralWithHttpInfo(response: ResponseContext): Promise<HttpInfo<OperationExecutionDetails >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: OperationExecutionDetails = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "OperationExecutionDetails", ""
            ) as OperationExecutionDetails;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Bad request error", body, response.headers);
        }
        if (isCodeInRange("404", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Referral not found", body, response.headers);
        }
        if (isCodeInRange("500", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Internal server error", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: OperationExecutionDetails = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "OperationExecutionDetails", ""
            ) as OperationExecutionDetails;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to updateCosellReferral
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async updateCosellReferralWithHttpInfo(response: ResponseContext): Promise<HttpInfo<OperationExecutionDetails >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: OperationExecutionDetails = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "OperationExecutionDetails", ""
            ) as OperationExecutionDetails;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Bad request error", body, response.headers);
        }
        if (isCodeInRange("500", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Internal server error", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: OperationExecutionDetails = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "OperationExecutionDetails", ""
            ) as OperationExecutionDetails;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to validateReferral
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async validateReferralWithHttpInfo(response: ResponseContext): Promise<HttpInfo<StructsValidateReferralResponse >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: StructsValidateReferralResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "StructsValidateReferralResponse", ""
            ) as StructsValidateReferralResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Bad Request", body, response.headers);
        }
        if (isCodeInRange("500", response.httpStatusCode)) {
            const body: ErrorResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ErrorResponse", ""
            ) as ErrorResponse;
            throw new ApiException<ErrorResponse>(response.httpStatusCode, "Internal Server Error", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: StructsValidateReferralResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "StructsValidateReferralResponse", ""
            ) as StructsValidateReferralResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

}
