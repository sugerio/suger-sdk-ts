import {expect, test} from "vitest";
import * as api from "../index";
import {createConfiguration, ProductApi, ServerConfiguration} from "../index";

// Live test against api.dev.suger.cloud. Set SUGER_API_KEY ("Key <api key>") to run it.
const apiKey = process.env.SUGER_API_KEY

test.skipIf(!apiKey)("test get offer by productId", async () => {

    // Implements a simple middleware to modify requests before (`pre`) they are sent
    // and after (`post`) they have been received
    class Test implements api.Middleware {
        pre(context: api.RequestContext): Promise<api.RequestContext> {
            // Modify context here and return
            return Promise.resolve(context);
        }

        post(context: api.ResponseContext): Promise<api.ResponseContext> {
            return Promise.resolve(context);
        }

    }

    const server = new ServerConfiguration<{}>("https://api.dev.suger.cloud", {})
    const authConfig: api.AuthMethodsConfiguration = {
        APIKeyAuth: apiKey!,
    }

    // Create configuration parameter object
    const configurationParameters = {
        baseServer: server, // First server is default
        authMethods: authConfig, // No auth is default
        promiseMiddleware: [new Test()],
    }
    const configuration = createConfiguration(configurationParameters);
    const product = new ProductApi(configuration);
    const orgId = "w43Vc6UfM"
    const productId = "gN-28oeRl"
    const offer = await product.getProduct(orgId, productId)
    expect(offer.id).toBe(productId)
})
