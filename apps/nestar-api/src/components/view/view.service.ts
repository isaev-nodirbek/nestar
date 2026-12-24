import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, ObjectId } from 'mongoose';
import { View } from '../../libs/dto/view/view.js';
import { ViewInput } from '../../libs/dto/view/view.input.js';
import { T } from '../../libs/types/common.js';
import { OrdinaryInquiry } from '../../libs/dto/property/property.input.js';
import { Properties } from '../../libs/dto/property/property.js';
import { ViewGroup } from '../../libs/enums/view.enum.js';
import { lookupVisit } from '../../libs/config.js';

@Injectable()
export class ViewService {
	constructor(@InjectModel('View') private readonly viewModel: Model<null>) {}

	public async recordView(input: ViewInput): Promise<View | null> {
		const viewExist = await this.checkViewExistence(input);
		if (!viewExist) {
			console.log('- New View Insert');
			return await this.viewModel.create(input);
		} else return null;
	}

	private async checkViewExistence(input: ViewInput): Promise<View | null> {
		const { memberId, viewRefId } = input;
		const search: T = { memberId, viewRefId };
		return await this.viewModel.findOne(search).exec();
	}

	public async getVisitedProperties(memberId: ObjectId, input: OrdinaryInquiry): Promise<Properties | null> {
		const { page, limit } = input;
		const match: T = { viewGroup: ViewGroup.PROPERTY, memberId: memberId };

		const data: T = await this.viewModel
			.aggregate([
				{ $match: match },
				{ $sort: { updatedAt: -1 } },
				{
					$lookup: {
						from: 'properties',
						localField: 'viewRefId',
						foreignField: '_id',
						as: 'visitedProperty',
					},
				},
				{ $unwind: '$visitedProperty' },
				{
					$facet: {
						list: [
							{ $skip: (page - 1) * limit },
							{ $limit: limit },
							lookupVisit,
							{ $unwind: '$visitedProperty.memberData' },
						],
						metaCounter: [{ $count: 'total' }],
					},
				},
			])
			.exec();

		console.log(data);
		const result: Properties = { list: [], metaCounter: data[0].metaCounter };
		console.log('result: ', result);
		result.list = data[0].list.map((ele: { visitedProperty: any }) => ele.visitedProperty);
		return result;
	}
}
