import { ObjectId } from 'bson';

export const availableAgentsSorts = ['createdAt', 'updatedAt', 'memberViews', 'memberRank'];
export const availableMemberSorts = ['createdAt', 'updatedAt', 'memberViews'];

export const shapeIntoMongoObjectid = (target: any) => {
	return typeof target === 'string' ? new ObjectId(target) : target;
};
