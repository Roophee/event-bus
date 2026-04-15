// TODO validation ZOD for first iteration
//  but ArkType is better. It should be used in final version.

import {EventSubscribers} from "./entetis";
import {getUniqueID} from "../utils/helpers";
import {EVENT_TYPE_ONCE} from "../constants/constants";


class EventBus {

    constructor(initialState: any) {
    }

    events = new Map<string, EventSubscribers>(); // Set функций подписчиков, для

    emit(event: string, payload: any) {
        const events = this.events.get(event);

        if(!events) return;

        //TODO  for() statement twice faster then forEach method in arrays.
        //  it could be optimized.

        events.subscribers.forEach(subscriber => subscriber.callback(payload));
    }

    subscribeOnce(event: string, callback: (payload: any) => void) {
        const uniqID = getUniqueID();
        const subscribers = this.getEventSubscribersOrCreateNew(event);

        return subscribers.addSubscriber(uniqID, callback, EVENT_TYPE_ONCE);
    }

    subscribe(event: string, callback: (payload: any) => void) {
        const uniqID = getUniqueID();
        const subscribers = this.getEventSubscribersOrCreateNew(event);

        return subscribers.addSubscriber(uniqID, callback);
    }

    getEventSubscribersOrCreateNew(event:string) {
        const subscribers = this.events.get(event)
        if (subscribers) return subscribers;

        const newSubscribers = new EventSubscribers();
        this.events.set(event, newSubscribers)

        return newSubscribers;
    }

    unsubscribe(event: string, callback: (payload: any) => void) {}
}
