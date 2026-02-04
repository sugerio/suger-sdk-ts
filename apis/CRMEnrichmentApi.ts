// TODO: better import syntax?
import {BaseAPIRequestFactory, RequiredError, COLLECTION_FORMATS} from './baseapi';
import {Configuration} from '../configuration';
import {RequestContext, HttpMethod, ResponseContext, HttpFile, HttpInfo} from '../http/http';
import {ObjectSerializer} from '../models/ObjectSerializer';
import {ApiException} from './exception';
import {canConsumeForm, isCodeInRange} from '../util';
import {SecurityAuthentication} from '../auth/auth';


import { PkgHandlerGetEnrichmentProgressResponse } from '../models/PkgHandlerGetEnrichmentProgressResponse';
import { PkgHandlerValidateQueryRequest } from '../models/PkgHandlerValidateQueryRequest';
import { PkgHandlerValidateQueryResponse } from '../models/PkgHandlerValidateQueryResponse';
import { TriggerOnDemandEnrichmentResponse } from '../models/TriggerOnDemandEnrichmentResponse';

/**
 * no description
 */
export class CRMEnrichmentApiRequestFactory extends BaseAPIRequestFactory {

    /**
     * Enriches a single CRM record with intelligence data when viewing the record in browser extension
     * Trigger on-demand CRM record enrichment
     * @param orgId Organization ID
     * @param companyDomain Company domain (e.g., acme.com)
     * @param crmRecordId CRM record ID
     * @param crmRecordType CRM record type (e.g., Opportunity, deals)
     * @param companyName Company name (fallback if domain lookup fails)
     */
    public async orgOrgIdCrmEnrichmentOnDemandPost(orgId: string, companyDomain: string, crmRecordId: string, crmRecordType: string, companyName?: string, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("CRMEnrichmentApi", "orgOrgIdCrmEnrichmentOnDemandPost", "orgId");
        }


        // verify required parameter 'companyDomain' is not null or undefined
        if (companyDomain === null || companyDomain === undefined) {
            throw new RequiredError("CRMEnrichmentApi", "orgOrgIdCrmEnrichmentOnDemandPost", "companyDomain");
        }


        // verify required parameter 'crmRecordId' is not null or undefined
        if (crmRecordId === null || crmRecordId === undefined) {
            throw new RequiredError("CRMEnrichmentApi", "orgOrgIdCrmEnrichmentOnDemandPost", "crmRecordId");
        }


        // verify required parameter 'crmRecordType' is not null or undefined
        if (crmRecordType === null || crmRecordType === undefined) {
            throw new RequiredError("CRMEnrichmentApi", "orgOrgIdCrmEnrichmentOnDemandPost", "crmRecordType");
        }



        // Path Params
        const localVarPath = '/org/{orgId}/crm/enrichment/on-demand'
            .replace('{' + 'orgId' + '}', encodeURIComponent(String(orgId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.POST);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")

        // Query Params
        if (companyDomain !== undefined) {
            requestContext.setQueryParam("companyDomain", ObjectSerializer.serialize(companyDomain, "string", ""));
        }

        // Query Params
        if (crmRecordId !== undefined) {
            requestContext.setQueryParam("crmRecordId", ObjectSerializer.serialize(crmRecordId, "string", ""));
        }

        // Query Params
        if (crmRecordType !== undefined) {
            requestContext.setQueryParam("crmRecordType", ObjectSerializer.serialize(crmRecordType, "string", ""));
        }

        // Query Params
        if (companyName !== undefined) {
            requestContext.setQueryParam("companyName", ObjectSerializer.serialize(companyName, "string", ""));
        }


        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * Returns the progress of enrichment for a specific CRM record type, including cycle status and record counts
     * Get CRM enrichment progress
     * @param orgId Organization ID
     * @param partner Partner (SALESFORCE or HUBSPOT)
     * @param service Service (CRM)
     * @param recordType Record type (e.g., Opportunity, Account, deals, companies)
     */
    public async orgOrgIdIntegrationPartnerServiceEnrichmentProgressGet(orgId: string, partner: string, service: string, recordType: string, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("CRMEnrichmentApi", "orgOrgIdIntegrationPartnerServiceEnrichmentProgressGet", "orgId");
        }


        // verify required parameter 'partner' is not null or undefined
        if (partner === null || partner === undefined) {
            throw new RequiredError("CRMEnrichmentApi", "orgOrgIdIntegrationPartnerServiceEnrichmentProgressGet", "partner");
        }


        // verify required parameter 'service' is not null or undefined
        if (service === null || service === undefined) {
            throw new RequiredError("CRMEnrichmentApi", "orgOrgIdIntegrationPartnerServiceEnrichmentProgressGet", "service");
        }


        // verify required parameter 'recordType' is not null or undefined
        if (recordType === null || recordType === undefined) {
            throw new RequiredError("CRMEnrichmentApi", "orgOrgIdIntegrationPartnerServiceEnrichmentProgressGet", "recordType");
        }


        // Path Params
        const localVarPath = '/org/{orgId}/integration/{partner}/{service}/enrichment/progress'
            .replace('{' + 'orgId' + '}', encodeURIComponent(String(orgId)))
            .replace('{' + 'partner' + '}', encodeURIComponent(String(partner)))
            .replace('{' + 'service' + '}', encodeURIComponent(String(service)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.GET);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")

        // Query Params
        if (recordType !== undefined) {
            requestContext.setQueryParam("recordType", ObjectSerializer.serialize(recordType, "string", ""));
        }


        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * Validates a SOQL query (Salesforce) or Search API query (HubSpot) by executing it and returning record count
     * Validate CRM query
     * @param orgId Organization ID
     * @param partner Partner (SALESFORCE or HUBSPOT)
     * @param service Service (CRM)
     * @param request Query validation request
     */
    public async orgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPost(orgId: string, partner: string, service: string, request: PkgHandlerValidateQueryRequest, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("CRMEnrichmentApi", "orgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPost", "orgId");
        }


        // verify required parameter 'partner' is not null or undefined
        if (partner === null || partner === undefined) {
            throw new RequiredError("CRMEnrichmentApi", "orgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPost", "partner");
        }


        // verify required parameter 'service' is not null or undefined
        if (service === null || service === undefined) {
            throw new RequiredError("CRMEnrichmentApi", "orgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPost", "service");
        }


        // verify required parameter 'request' is not null or undefined
        if (request === null || request === undefined) {
            throw new RequiredError("CRMEnrichmentApi", "orgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPost", "request");
        }


        // Path Params
        const localVarPath = '/org/{orgId}/integration/{partner}/{service}/enrichment/validate-query'
            .replace('{' + 'orgId' + '}', encodeURIComponent(String(orgId)))
            .replace('{' + 'partner' + '}', encodeURIComponent(String(partner)))
            .replace('{' + 'service' + '}', encodeURIComponent(String(service)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.POST);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")


        // Body Params
        const contentType = ObjectSerializer.getPreferredMediaType([
            "application/json"
        ]);
        requestContext.setHeaderParam("Content-Type", contentType);
        const serializedBody = ObjectSerializer.stringify(
            ObjectSerializer.serialize(request, "PkgHandlerValidateQueryRequest", ""),
            contentType
        );
        requestContext.setBody(serializedBody);

        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

}

export class CRMEnrichmentApiResponseProcessor {

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to orgOrgIdCrmEnrichmentOnDemandPost
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async orgOrgIdCrmEnrichmentOnDemandPostWithHttpInfo(response: ResponseContext): Promise<HttpInfo<TriggerOnDemandEnrichmentResponse >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: TriggerOnDemandEnrichmentResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "TriggerOnDemandEnrichmentResponse", ""
            ) as TriggerOnDemandEnrichmentResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const body: { [key: string]: string; } = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "{ [key: string]: string; }", ""
            ) as { [key: string]: string; };
            throw new ApiException<{ [key: string]: string; }>(response.httpStatusCode, "Bad Request", body, response.headers);
        }
        if (isCodeInRange("404", response.httpStatusCode)) {
            const body: { [key: string]: string; } = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "{ [key: string]: string; }", ""
            ) as { [key: string]: string; };
            throw new ApiException<{ [key: string]: string; }>(response.httpStatusCode, "Not Found", body, response.headers);
        }
        if (isCodeInRange("500", response.httpStatusCode)) {
            const body: { [key: string]: string; } = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "{ [key: string]: string; }", ""
            ) as { [key: string]: string; };
            throw new ApiException<{ [key: string]: string; }>(response.httpStatusCode, "Internal Server Error", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: TriggerOnDemandEnrichmentResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "TriggerOnDemandEnrichmentResponse", ""
            ) as TriggerOnDemandEnrichmentResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to orgOrgIdIntegrationPartnerServiceEnrichmentProgressGet
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async orgOrgIdIntegrationPartnerServiceEnrichmentProgressGetWithHttpInfo(response: ResponseContext): Promise<HttpInfo<PkgHandlerGetEnrichmentProgressResponse >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: PkgHandlerGetEnrichmentProgressResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "PkgHandlerGetEnrichmentProgressResponse", ""
            ) as PkgHandlerGetEnrichmentProgressResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const body: { [key: string]: string; } = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "{ [key: string]: string; }", ""
            ) as { [key: string]: string; };
            throw new ApiException<{ [key: string]: string; }>(response.httpStatusCode, "Bad Request", body, response.headers);
        }
        if (isCodeInRange("404", response.httpStatusCode)) {
            const body: { [key: string]: string; } = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "{ [key: string]: string; }", ""
            ) as { [key: string]: string; };
            throw new ApiException<{ [key: string]: string; }>(response.httpStatusCode, "Not Found", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: PkgHandlerGetEnrichmentProgressResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "PkgHandlerGetEnrichmentProgressResponse", ""
            ) as PkgHandlerGetEnrichmentProgressResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to orgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPost
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async orgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPostWithHttpInfo(response: ResponseContext): Promise<HttpInfo<PkgHandlerValidateQueryResponse >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: PkgHandlerValidateQueryResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "PkgHandlerValidateQueryResponse", ""
            ) as PkgHandlerValidateQueryResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const body: { [key: string]: string; } = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "{ [key: string]: string; }", ""
            ) as { [key: string]: string; };
            throw new ApiException<{ [key: string]: string; }>(response.httpStatusCode, "Bad Request", body, response.headers);
        }
        if (isCodeInRange("404", response.httpStatusCode)) {
            const body: { [key: string]: string; } = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "{ [key: string]: string; }", ""
            ) as { [key: string]: string; };
            throw new ApiException<{ [key: string]: string; }>(response.httpStatusCode, "Not Found", body, response.headers);
        }
        if (isCodeInRange("500", response.httpStatusCode)) {
            const body: { [key: string]: string; } = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "{ [key: string]: string; }", ""
            ) as { [key: string]: string; };
            throw new ApiException<{ [key: string]: string; }>(response.httpStatusCode, "Internal Server Error", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: PkgHandlerValidateQueryResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "PkgHandlerValidateQueryResponse", ""
            ) as PkgHandlerValidateQueryResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

}
