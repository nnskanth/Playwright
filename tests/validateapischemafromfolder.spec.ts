import {test, expect} from '@playwright/test';
import envConfig from '../environment/env.config.json';
import userschema from '../schemas/users.schema.json';
import {Ajv} from 'ajv';
import {validateschema} from '../utils/schemavalidator';

test("Validate the schema where it is in a json format in a folder within the project", async({request})=>{

    const response = await request.get(`${envConfig.apiUrl}users?page=2`);
    expect(response.status()).toBe(200);
    const responsebody = await response.json();

    const AJVobj = new Ajv();
    const schemaresponse = AJVobj.compile(userschema);
    const result = schemaresponse(responsebody);
    expect(result, JSON.stringify(schemaresponse.errors)).toBe(true);

});

test("Validate the schema where it is in a json format in a folder from a file", async({request})=>{

    const response = await request.get(`${envConfig.apiUrl}users?page=2`);
        expect(response.status()).toBe(200);
    const responsebody = await response.json();

    validateschema(userschema, responsebody);

});