#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { S3CDNStaticShopStack } from '../lib/infra-stack';

const app = new cdk.App();
new S3CDNStaticShopStack(app, 'S3CDNStaticShopStack', {
  env: { account: process.env.CDK_DEFAULT_ACCOUNT, region: process.env.CDK_DEFAULT_REGION },
});
