import { registerEnumType } from '@nestjs/graphql';

export enum Message {
	SOMETHING_WENT_WRONG = 'Something went wrong!',
	NO_DATA_FOUND = 'No data found!',
	CREATE_FAILED = 'Create  failed!',
	UPDATE_FAILED = 'Update  failed',
	REMOVE_FAILED = 'Remove  Failed',
	UPLOAD_FAILED = 'Upolad failed',
	BAD_REQUEST = 'Bad request',

	USED_MEMBER_NICK_OR_PHONE = 'Already used member nick or phone',
	NO_MEMBER_NICK = 'No member with that mamber nick',
	BLOCKED_USER = 'You have been blocked',
	WRONG_PASSWORD = 'Wrong Password, Please try again',
	NOT_AUTHENTICATED = 'You are not authenticated, Please login first',
	TOKEN_NOT_EXIT = 'Bearer Token is not provided!',
	ONLY_SPECIFIC_ROLES_ALLOWED = 'Allowed only for members with specific roles',
	NOT_ALOWED_REQUEST = 'Not Alloed request!',
	PROVIDE_ALLOWED_FORMAT = 'Please provide jpg, jpeg or png images!',
	SELF_SUBSCRIPTION_DENIED = 'self Subscription is denied',
	TOKEN_NOT_EXIST = 'Token do not exist',
}

export enum Direction {
	ASC = 1,
	DESC = -1,
}
registerEnumType(Direction, { name: 'Direction' });
