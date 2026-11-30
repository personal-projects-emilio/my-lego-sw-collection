import type { BricksetIgnoreList } from 'types/brickset'
import type { LooseMinifigsList, MinifigsList } from 'types/minifigs'
import type { ResaleSetsList } from 'types/resale'
import type { SetsList } from 'types/sets'
import type { TagsList } from 'types/tags'
import type { TimelineList } from 'types/timeline'

const noDimensions = { depth: null, height: null, width: null }

export const mockTagsList = [
  { id: 'characters', label: 'Characters', appliesTo: 'both', inherited: true },
  { id: 'jedi', label: 'Jedi', parent: 'characters' },
  { id: 'luke-skywalker', label: 'Luke Skywalker', parent: 'jedi' },
  { id: 'sith', label: 'Sith', parent: 'characters' },
  { id: 'darth-vader', label: 'Darth Vader', parent: 'sith' },
  { id: 'vehicles', label: 'Vehicles', appliesTo: 'sets', inherited: false },
  { id: 'starfighter', label: 'Starfighter', parent: 'vehicles' },
  { id: 'exclusive', label: 'Exclusive', appliesTo: 'both', inherited: false },
] satisfies TagsList

export const mockTimelineList = [
  { id: 'skywalker-saga', label: 'Skywalker Saga' },
  {
    id: 'original-trilogy',
    label: 'Original Trilogy',
    parent: 'skywalker-saga',
  },
  {
    id: 'a-new-hope',
    label: 'A New Hope',
    parent: 'original-trilogy',
    kind: 'movie',
    start: 0,
  },
  {
    id: 'empire-strikes-back',
    label: 'The Empire Strikes Back',
    parent: 'original-trilogy',
    kind: 'movie',
    start: 3,
  },
  { id: 'new-republic', label: 'New Republic' },
  {
    id: 'the-mandalorian',
    label: 'The Mandalorian',
    parent: 'new-republic',
    kind: 'show',
    start: 9,
    end: 11,
  },
] satisfies TimelineList

export const mockMinifigsList = [
  {
    id: 'sw0001a',
    characterName: 'Luke Skywalker',
    name: 'Mock Luke Skywalker, Pilot',
    tags: ['luke-skywalker'],
    timeline: ['a-new-hope'],
  },
  {
    id: 'sw0004',
    characterName: 'Darth Vader',
    name: 'Mock Darth Vader',
    tags: ['darth-vader'],
    timeline: [],
  },
  {
    id: 'sw0101',
    characterName: 'Rebel Pilot',
    name: 'Mock Rebel Pilot, shared by two sets',
    tags: [],
    timeline: [],
  },
  {
    id: 'sw1200',
    characterName: 'Din Djarin',
    name: 'Mock Din Djarin with a long name that does not fit in a narrow column',
    tags: ['exclusive'],
    timeline: ['the-mandalorian'],
  },
] satisfies MinifigsList

const mockPrices = {
  bought: 40,
  brickLinkSoldPriceNew: 80,
  brickLinkSoldPriceUsed: 55,
  marketValue: 70,
  storeValue: 50,
}

const mockSetDefaults = {
  retired: false,
  exitDate: null,
  location: 'Shelf C',
  note: '',
  tags: [],
  timeline: [],
  prices: mockPrices,
  bricksetImagePath: null,
  EAN: null,
  UPC: null,
  content: {
    bags: true,
    box: true,
    notice: true,
    partsQuantity: 300,
    minifigs: [],
  },
  dimensions: { box: noDimensions, model: noDimensions },
}

export const mockSetsList = [
  {
    id: 99001,
    name: 'Mock X-wing, retired',
    subtheme: 'Original Trilogy',
    releaseYear: 2019,
    retired: true,
    exitDate: '2021-12-31',
    ownedQuantity: 1,
    location: 'Shelf A',
    note: '',
    tags: ['starfighter'],
    timeline: ['a-new-hope'],
    prices: mockPrices,
    bricksetImagePath: null,
    EAN: null,
    UPC: null,
    content: {
      bags: true,
      box: true,
      notice: true,
      partsQuantity: 474,
      minifigs: [
        {
          id: 'sw0001a',
          characterName: 'Luke Skywalker',
          quantity: 1,
          isInFrame: false,
        },
        {
          id: 'sw0101',
          characterName: 'Rebel Pilot',
          quantity: 1,
          isInFrame: false,
        },
      ],
    },
    dimensions: { box: noDimensions, model: noDimensions },
  },
  {
    id: '99002-2',
    name: 'Mock TIE Fighter',
    subtheme: 'Original Trilogy',
    releaseYear: 2024,
    retired: false,
    exitDate: null,
    ownedQuantity: 2,
    location: 'Shelf B',
    note: 'Second copy still sealed',
    tags: ['starfighter', 'exclusive'],
    timeline: ['empire-strikes-back'],
    prices: { ...mockPrices, bought: 30 },
    bricksetImagePath: null,
    EAN: null,
    UPC: null,
    content: {
      bags: null,
      box: false,
      notice: true,
      partsQuantity: null,
      minifigs: [
        {
          id: 'sw0004',
          characterName: 'Darth Vader',
          quantity: 1,
          isInFrame: true,
        },
        {
          id: 'sw0101',
          characterName: 'Rebel Pilot',
          quantity: 2,
          isInFrame: false,
        },
      ],
    },
    dimensions: {
      box: { depth: 9, height: 26, width: 38 },
      model: noDimensions,
    },
  },
  {
    ...mockSetDefaults,
    id: 99005,
    name: 'Mock AT-AT',
    subtheme: 'Original Trilogy',
    releaseYear: 2020,
    ownedQuantity: 1,
    tags: ['vehicles'],
    timeline: ['empire-strikes-back'],
  },
  {
    ...mockSetDefaults,
    id: 99006,
    name: 'Mock Razor Crest',
    subtheme: 'The Mandalorian',
    releaseYear: 2023,
    ownedQuantity: 1,
    timeline: ['the-mandalorian'],
    content: {
      ...mockSetDefaults.content,
      minifigs: [
        {
          id: 'sw1200',
          characterName: 'Din Djarin',
          quantity: 1,
          isInFrame: false,
        },
      ],
    },
  },
  {
    ...mockSetDefaults,
    id: 99007,
    name: 'Mock Snowspeeder',
    subtheme: 'Original Trilogy',
    releaseYear: 2022,
    retired: true,
    exitDate: '2023-12-31',
    ownedQuantity: 0,
  },
  {
    ...mockSetDefaults,
    id: 99008,
    name: 'Mock Naboo Starfighter',
    subtheme: 'Prequel Trilogy',
    releaseYear: 2021,
    ownedQuantity: 3,
    location: 'Shelf A',
  },
] satisfies SetsList

export const mockLooseMinifigsList = [
  {
    id: 'sw0004',
    isInFrame: false,
    quantity: 2,
    unitBoughtPrice: 12,
    unitMarketValue: 18,
  },
  {
    id: 'sw1200',
    isInFrame: true,
    quantity: 1,
    unitBoughtPrice: 25,
    unitMarketValue: 30,
  },
] satisfies LooseMinifigsList

export const mockResaleSetsList = [
  {
    id: 99003,
    name: 'Mock Millennium Falcon',
    frenchName: 'Faucon Millenium factice',
    officialPrice: 170,
    retired: false,
    exitDate: null,
    quantityBought: 3,
    unitBoughtPrice: 120,
    unitSellingPrice: 190,
    quantitySold: 1,
    setCondition: 'sealed',
    boxCondition: 'good',
    location: 'Storage',
  },
] satisfies ResaleSetsList

export const mockBricksetIgnoreList = {
  ids: ['99004-1'],
  subthemes: ['Mock Ignored Subtheme'],
  themes: [],
} satisfies BricksetIgnoreList

export const mockRemovedFilterSearch =
  '?minifigId=sw0001a,sw9999zz&tags=gone-tag'
