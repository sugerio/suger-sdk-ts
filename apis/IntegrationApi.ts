// TODO: better import syntax?
import {BaseAPIRequestFactory, RequiredError, COLLECTION_FORMATS} from './baseapi';
import {Configuration} from '../configuration';
import {RequestContext, HttpMethod, ResponseContext, HttpFile, HttpInfo} from '../http/http';
import {ObjectSerializer} from '../models/ObjectSerializer';
import {ApiException} from './exception';
import {canConsumeForm, isCodeInRange} from '../util';
import {SecurityAuthentication} from '../auth/auth';


import { HandlerGetEnrichmentProgressResponse } from '../models/HandlerGetEnrichmentProgressResponse';
import { HandlerValidateQueryRequest } from '../models/HandlerValidateQueryRequest';
import { HandlerValidateQueryResponse } from '../models/HandlerValidateQueryResponse';

/**
 * no description
 */
export class IntegrationApiRequestFactory extends BaseAPIRequestFactory {

    /**
     * Returns progress details (processed / total / failed counts) for a CRM enrichment run scoped to the given record type.
     * Get CRM enrichment progress
     * @param orgId Organization ID
     * @param partner Partner (SALESFORCE or HUBSPOT)
     * @param service Service (CRM)
     * @param recordType CRM record type (e.g. Opportunity, Account)
     */
    public async getEnrichmentProgress(orgId: string, partner: string, service: string, recordType: string, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("IntegrationApi", "getEnrichmentProgress", "orgId");
        }


        // verify required parameter 'partner' is not null or undefined
        if (partner === null || partner === undefined) {
            throw new RequiredError("IntegrationApi", "getEnrichmentProgress", "partner");
        }


        // verify required parameter 'service' is not null or undefined
        if (service === null || service === undefined) {
            throw new RequiredError("IntegrationApi", "getEnrichmentProgress", "service");
        }


        // verify required parameter 'recordType' is not null or undefined
        if (recordType === null || recordType === undefined) {
            throw new RequiredError("IntegrationApi", "getEnrichmentProgress", "recordType");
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
     * Validates a SOQL (Salesforce) or Search API (HubSpot) query by executing it and returning the matched record count.
     * Validate CRM enrichment query
     * @param orgId Organization ID
     * @param partner Partner (SALESFORCE or HUBSPOT)
     * @param service Service (CRM)
     * @param request Query validation request
     */
    public async validateEnrichmentQuery(orgId: string, partner: string, service: string, request: HandlerValidateQueryRequest, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("IntegrationApi", "validateEnrichmentQuery", "orgId");
        }


        // verify required parameter 'partner' is not null or undefined
        if (partner === null || partner === undefined) {
            throw new RequiredError("IntegrationApi", "validateEnrichmentQuery", "partner");
        }


        // verify required parameter 'service' is not null or undefined
        if (service === null || service === undefined) {
            throw new RequiredError("IntegrationApi", "validateEnrichmentQuery", "service");
        }


        // verify required parameter 'request' is not null or undefined
        if (request === null || request === undefined) {
            throw new RequiredError("IntegrationApi", "validateEnrichmentQuery", "request");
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
            ObjectSerializer.serialize(request, "HandlerValidateQueryRequest", ""),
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

export class IntegrationApiResponseProcessor {

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to getEnrichmentProgress
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async getEnrichmentProgressWithHttpInfo(response: ResponseContext): Promise<HttpInfo<HandlerGetEnrichmentProgressResponse >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: HandlerGetEnrichmentProgressResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "HandlerGetEnrichmentProgressResponse", ""
            ) as HandlerGetEnrichmentProgressResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const body: string = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "string", ""
            ) as string;
            throw new ApiException<string>(response.httpStatusCode, "Bad request", body, response.headers);
        }
        if (isCodeInRange("404", response.httpStatusCode)) {
            const body: string = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "string", ""
            ) as string;
            throw new ApiException<string>(response.httpStatusCode, "Integration not found", body, response.headers);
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
            const body: HandlerGetEnrichmentProgressResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "HandlerGetEnrichmentProgressResponse", ""
            ) as HandlerGetEnrichmentProgressResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to validateEnrichmentQuery
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async validateEnrichmentQueryWithHttpInfo(response: ResponseContext): Promise<HttpInfo<HandlerValidateQueryResponse >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: HandlerValidateQueryResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "HandlerValidateQueryResponse", ""
            ) as HandlerValidateQueryResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const body: string = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "string", ""
            ) as string;
            throw new ApiException<string>(response.httpStatusCode, "Bad request", body, response.headers);
        }
        if (isCodeInRange("404", response.httpStatusCode)) {
            const body: string = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "string", ""
            ) as string;
            throw new ApiException<string>(response.httpStatusCode, "Integration not found", body, response.headers);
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
            const body: HandlerValidateQueryResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "HandlerValidateQueryResponse", ""
            ) as HandlerValidateQueryResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

}
