// TODO: better import syntax?
import {BaseAPIRequestFactory, RequiredError, COLLECTION_FORMATS} from './baseapi';
import {Configuration} from '../configuration';
import {RequestContext, HttpMethod, ResponseContext, HttpFile, HttpInfo} from '../http/http';
import {ObjectSerializer} from '../models/ObjectSerializer';
import {ApiException} from './exception';
import {canConsumeForm, isCodeInRange} from '../util';
import {SecurityAuthentication} from '../auth/auth';


import { ErrorResponse } from '../models/ErrorResponse';
import { GithubComSugerioMarketplaceServicePkgStructsPartnerConnectionSearchResult } from '../models/GithubComSugerioMarketplaceServicePkgStructsPartnerConnectionSearchResult';

/**
 * no description
 */
export class CosellApiRequestFactory extends BaseAPIRequestFactory {

    /**
     * Search for connected partners by name for AWS co-sell
     * Search partner connections
     * @param orgId Organization ID
     * @param query Search query (partner name)
     * @param limit Maximum results (default 20, max 100)
     */
    public async orgOrgIdCosellPartnerAWSSearchPartnerPost(orgId: string, query: string, limit?: number, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'orgId' is not null or undefined
        if (orgId === null || orgId === undefined) {
            throw new RequiredError("CosellApi", "orgOrgIdCosellPartnerAWSSearchPartnerPost", "orgId");
        }


        // verify required parameter 'query' is not null or undefined
        if (query === null || query === undefined) {
            throw new RequiredError("CosellApi", "orgOrgIdCosellPartnerAWSSearchPartnerPost", "query");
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

}

export class CosellApiResponseProcessor {

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to orgOrgIdCosellPartnerAWSSearchPartnerPost
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async orgOrgIdCosellPartnerAWSSearchPartnerPostWithHttpInfo(response: ResponseContext): Promise<HttpInfo<Array<GithubComSugerioMarketplaceServicePkgStructsPartnerConnectionSearchResult> >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: Array<GithubComSugerioMarketplaceServicePkgStructsPartnerConnectionSearchResult> = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "Array<GithubComSugerioMarketplaceServicePkgStructsPartnerConnectionSearchResult>", ""
            ) as Array<GithubComSugerioMarketplaceServicePkgStructsPartnerConnectionSearchResult>;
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
            const body: Array<GithubComSugerioMarketplaceServicePkgStructsPartnerConnectionSearchResult> = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "Array<GithubComSugerioMarketplaceServicePkgStructsPartnerConnectionSearchResult>", ""
            ) as Array<GithubComSugerioMarketplaceServicePkgStructsPartnerConnectionSearchResult>;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

}
