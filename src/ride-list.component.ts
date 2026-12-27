import { BaseComponent } from './shared/base-component';
import { combineLatest } from 'rxjs';
import {
    Component,
    ControllerMetadata,
    css,
    di,
    emit,
    html,
    metadata,
} from 'fudgel';
import { FileService } from './services/file.service';
import { isRiding, RideService } from './services/ride.service';
import { PreferenceService } from './services/preference.service';
import {
    rideDeleteDetails,
    RideFormat,
    rideSpace,
    showRide,
    ShownRide,
} from './ride/show-ride';

// All rides on this device. Sends a "show" event with the ID of one, like the
// controls in it.
@Component('ride-list', {
    prop: ['from'],
    style: css`
        :host {
            display: block;
            max-width: 45rem;
        }

        h2 {
            font-size: 1.2em;
            margin: 1rem 0 0.25rem;
        }

        h3 {
            font-size: 1em;
            margin: 0;
        }

        p {
            margin: 0.25rem 0 0.5rem;
        }

        .row {
            border-top: var(--table-border);
            padding: 0.5rem 0;
        }

        .buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 0.25rem 0.5rem;
            margin-top: 0.25rem;
        }
    `,
    template: html`
        <ride-controls></ride-controls>
        <h2 #ref="heading" tabindex="-1">{{text('ride.list')}}</h2>
        <p *if="isEmpty">{{text('ride.none')}}</p>
        <p *if="space">{{space}}</p>
        <div
            *for="item of rides track item.id"
            class="row"
            role="group"
            aria-label="{{item.title}}"
        >
            <h3>{{item.title}}</h3>
            <div *if="item.note">{{item.note}}</div>
            <div>{{item.details}}</div>
            <div *if="item.inOtherTab">{{text('ride.inOtherTab')}}</div>
            <div *if="!item.inOtherTab" class="buttons">
                <button
                    id="ride-{{item.id}}"
                    aria-label="{{text('ride.openNamed', {title: item.title})}}"
                    @click="show(item.id)"
                >
                    {{text('ride.open')}}
                </button>
                <confirm-button
                    label="ride.delete"
                    question="ride.deleteQuestion"
                    action="ride.delete"
                    .details="item.deleteDetails"
                    @confirm="remove(item.id)"
                ></confirm-button>
            </div>
        </div>
        <button .disabled="isOpening" @click="openFile()">
            {{text('ride.openFile')}}
        </button>
        <p role="status">{{opening}}</p>
    `,
})
export class RideListComponent extends BaseComponent {
    // The ride that was shown before. Its button gets the focus.
    from = 0;
    // Set by the template
    heading?: HTMLElement;
    isEmpty = false;
    isOpening = false;
    // Empty when no file is being opened
    opening = '';
    rides: (ShownRide & { deleteDetails: string })[] = [];
    space = '';
    [metadata]!: ControllerMetadata;
    private readonly _fileService = di(FileService);
    private readonly _rideService = di(RideService);

    constructor() {
        super();
        const preferences = di(PreferenceService);
        const format: RideFormat = {
            speedUnit: preferences.speedUnit(),
            temperatureUnit: preferences.temperatureUnit(),
            text: this._text,
        };
        this._watch(
            combineLatest([
                this._rideService.list(),
                this._rideService.state(),
            ]),
            ([{ all, held, space }, state]) => {
                // Not the one that is recorded now. It has its own numbers.
                const rides = (all ?? []).filter(
                    (x) => !isRiding(state) || x.id !== state.info?.id
                );
                this.isOpening = state.isOpening;
                this.opening = state.isOpening ? this.text('ride.opening') : '';
                this.isEmpty = !!all && !rides.length;
                this.space = rides.length
                    ? rideSpace(rides, space, this._text)
                    : '';
                this.rides = rides.map((x) => ({
                    ...showRide(x, held.includes(x.id), format),
                    deleteDetails: rideDeleteDetails(x, format),
                }));
            }
        );
        this._rideService.refresh();
    }

    onViewInit() {
        if (this.from) {
            const { host } = this[metadata];
            const button = host.querySelector<HTMLElement>(
                `#ride-${this.from}`
            );
            (button ?? this.heading)?.focus();
        }
    }

    async openFile() {
        const id = await this._fileService.openRide();

        if (id !== null) {
            this.show(id);
        } else if (!this.isOpening) {
            // The reason is there, above all rides.
            this[metadata]?.host.scrollIntoView();
        }
    }

    async remove(id: number) {
        await this._rideService.remove(id);
        // The button is gone.
        this.heading?.focus();
    }

    show(id: number) {
        emit(this as any, 'show', id);
    }
}
