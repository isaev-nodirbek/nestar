import { Module } from '@nestjs/common';
import { PropertyResolver } from './property.resolver.js';
import { MongooseModule } from '@nestjs/mongoose';
import PropertySchema from '../../schemas/Property.model.js';
import { AuthModule } from '../auth/auth.module.js';
import { ViewModule } from '../view/view.module.js';
import { PropertyService } from './property.service.js';

@Module({
	imports: [
		MongooseModule.forFeature([
			{
				name: 'Property',
				schema: PropertySchema,
			},
		]),
		AuthModule,
		ViewModule,
	],
	providers: [PropertyResolver, PropertyService],
})
export class PropertyModule {}
