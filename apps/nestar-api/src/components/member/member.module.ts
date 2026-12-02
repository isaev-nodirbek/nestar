import { Module } from '@nestjs/common';
import { MemberResolver } from './member.resolver.js';
import { MemberService } from './member.service.js';
import MemberSchema from '../../schemas/Member.model.js';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
	imports: [MongooseModule.forFeature([{ name: 'Member', schema: MemberSchema }])],
	providers: [MemberResolver, MemberService],
})
export class MemberModule {}
