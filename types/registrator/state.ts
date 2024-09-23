import moment from "moment";
import 'moment/locale/ru'

export type IRegistratorState = {
	isOnline: boolean;
	onlineUpdateTime: moment.Moment;
}

export const RegistratorStateToString = (state: IRegistratorState) => {
	moment.locale('ru');
	return `${state.isOnline ? "онлайн" : "был онлайн " + state.onlineUpdateTime.fromNow()}`
}