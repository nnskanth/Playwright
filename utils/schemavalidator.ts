import {Ajv} from 'ajv';
import { expect } from '@playwright/test';

const AJVObj = new Ajv();
export function validateschema(schema:object, responsebody: unknown):void {
    
    const validate = AJVObj.compile(schema);
    const result = validate(responsebody);

    if(!result){
        console.error('Ajv Schema Validation Errors:', JSON.stringify(validate.errors, null, 2));
    }

    expect(result, 'API response should match the expected JSON schema').toBe(true);
}

export class forus{
    
}


