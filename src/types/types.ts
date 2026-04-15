import {EVENT_TYPE_ALWAYS, EVENT_TYPE_ONCE} from "../constants/constants";

export type SubscriptionQuantityType = typeof EVENT_TYPE_ALWAYS | typeof EVENT_TYPE_ONCE;
