import {SubscribersStuff} from "./subscribersStuff";
import {SubscriptionQuantityType} from "../../types/types";
import {EVENT_TYPE_ALWAYS} from "../../constants/constants";

export class EventSubscribers {
    constructor() {
    }

    subscribers: Map<string, SubscribersStuff> = new Map();

    addSubscriber(id: string, callback: (payload: any) => void, type: SubscriptionQuantityType = EVENT_TYPE_ALWAYS) {
        const removeCallback = () => {
            //    this.removeSubscriber(id);
            this.subscribers.delete(id);
        };

        const stuff = new SubscribersStuff(callback, removeCallback, type);

        this.subscribers.set(id, stuff);

        return removeCallback;
    }

    removeSubscriber(id: string) {
        this.subscribers.delete(id);
    }
}
