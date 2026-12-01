import { Query, Resolver } from '@nestjs/graphql';

@Resolver()
export class AppReslover {
	@Query(() => String)
	public sayHello(): string {
		return 'GraphQL API Server';
	}
}
