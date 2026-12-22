import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { FollowService } from './follow.service.js';
import { UseGuards } from '@nestjs/common';
import { Follower } from '../../libs/dto/follow/follow.js';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import { AuthMember } from '../auth/decorators/authMember.decorator.js';
import { shapeIntoMongoObjectid } from '../../libs/config.js';
import type { ObjectId } from 'mongoose';

@Resolver()
export class FollowResolver {
	constructor(private readonly followService: FollowService) {}

	@UseGuards(AuthGuard)
	@Mutation((returns) => Follower)
	public async subscribe(@Args('input') input: string, @AuthMember('_id') memberId: ObjectId): Promise<Follower> {
		console.log('Mutation: subscribe');
		const followingId = shapeIntoMongoObjectid(input);
		return await this.followService.subscribe(memberId, followingId);
	}
}
