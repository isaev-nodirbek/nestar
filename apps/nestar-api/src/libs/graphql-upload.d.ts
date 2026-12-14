declare module 'graphql-upload' {
	import type { ReadStream } from 'node:fs';
	import type { RequestHandler } from 'express';
	import type { GraphQLScalarType } from 'graphql';

	export interface FileUpload {
		filename: string;
		mimetype: string;
		encoding: string;
		createReadStream(options?: { encoding?: BufferEncoding; highWaterMark?: number }): ReadStream;
	}

	export const GraphQLUpload: GraphQLScalarType<Promise<FileUpload>, never>;

	export function graphqlUploadExpress(options?: {
		maxFieldSize?: number;
		maxFileSize?: number;
		maxFiles?: number;
	}): RequestHandler;
}
