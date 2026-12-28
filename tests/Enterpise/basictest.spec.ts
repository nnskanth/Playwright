import {test, expect, request, APIRequestContext }from "@playwright/test";
import { APIResponse } from "@playwright/test";

let apicontext : APIRequestContext;


    await apirequest.dispose(

test("fsf", async()=>{

    const apirequest= await request.newContext({
        baseURL: "",
        extraHTTPHeaders: {
            'Content-type': 'application/json',
        },
    });
    )

});