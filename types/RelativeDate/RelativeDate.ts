import moment from "moment/moment";

export type RelativeDate =
	'now'
	| 'one_day_ago'
	| 'one_week_ago'
	| 'one_month_ago'
	| 'three_months_ago'
	| 'six_months_ago'
	| 'one_year_ago';

// Function to convert RelativeDate to moment.Moment
export function convertRelativeDateToMoment(relativeDate: RelativeDate): moment.Moment {
	switch (relativeDate) {
		case 'now':
			return moment()
		case 'one_day_ago':
			return moment().subtract(1, 'days');
		case 'one_week_ago':
			return moment().subtract(1, 'weeks');
		case 'one_month_ago':
			return moment().subtract(1, 'months');
		case 'three_months_ago':
			return moment().subtract(3, 'months');
		case 'six_months_ago':
			return moment().subtract(6, 'months');
		case 'one_year_ago':
			return moment().subtract(1, 'years');
		default:
			throw new Error('Invalid RelativeDate value');
	}
}