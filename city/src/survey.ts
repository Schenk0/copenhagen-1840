import {quintus} from './quintus/plan'
import {glacis} from './glacis/plan'
import {soelvgade} from './soelvgade/plan'
import {vestre} from './vestre/plan'
import {toldbod} from './toldbod/plan'
import {exercise} from './exercise/plan'
import {gammelholm} from './gammelholm/plan'
import {toejhus} from './toejhus/plan'
import {porte} from './porte/plan'
import {orlog} from './orlog/plan'
import {frederiksstad} from './frederiksstad/plan'
import {kastellet} from './kastellet/plan'
import {nyboder} from './nyboder/plan'
import {amalienborg} from './amalienborg/plan'
import {dokken} from './dokken/plan'
import {asiatic} from './asiatisk/plan'
import {wilders} from './wilders/plan'
import {christians} from './christians/plan'
import {southWall} from './christiansvold/plan'
import {kongens} from './kongens/plan'
import {rasphus} from './rasphus/plan'
import {christian} from './christianshavn/plan'
import {gate} from './gates/plan'
import {frelsers} from './frelsers/plan'
import {nytorv} from './nytorv/plan'
import {defence} from './defence/plan'
import {spirit} from './spirit/plan'
import {nikolaj} from './nikolaj/plan'
import {rosenborg} from './rosenborg/plan'
import {nyhavn} from './nyhavn/plan'
import {vogngaard} from './vogngaard/plan'
import {horseback} from './ridebane/plan'
import {latin} from './latin/plan'
import {holmen} from './holmen/plan'
import {trinity} from './trinity/plan'
import {royalQuarter} from './palace/castlePlan'
import {churchQuarter} from './palace/plan'
import type {District} from './district'

export const districts: District[] = [churchQuarter, royalQuarter, horseback, vogngaard, trinity, holmen, latin, nyhavn, rosenborg, nikolaj, spirit, defence, nytorv, frelsers, gate, asiatic, dokken, christian, wilders, rasphus, kongens, southWall, christians, nyboder, amalienborg, kastellet, frederiksstad, orlog, porte, toejhus, toldbod, exercise, gammelholm, vestre, soelvgade, quintus, glacis]
export const sites = districts.flatMap(d => d.sites)
export const visits = districts.flatMap(d => d.visits)
export const replaced = new Set(sites.flatMap(s => s.omit))
export const levels = districts.flatMap(d => d.level ?? [])
export const limits = districts.flatMap(d => d.limit ?? [])
export const ceilings = districts.flatMap(d => d.blocked ?? [])
export const flights = districts.flatMap(d => d.flight ?? [])
