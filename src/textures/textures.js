import { LinearFilter, NearestFilter, TextureLoader } from "three";

import {
  bricksImg,
  cobblestoneImg,
  dirtImg,
  glassImg,
  oakLogImg,
  oakPlanksImg,
  sandImg,
  snowImg,
  stoneBricksImg,
  moonImg,
} from "./images";

export const bricksTexture = new TextureLoader().load(bricksImg);
bricksTexture.magFilter = NearestFilter;

export const cobblestoneTexture = new TextureLoader().load(cobblestoneImg);
cobblestoneTexture.magFilter = NearestFilter;

export const dirtTexture = new TextureLoader().load(dirtImg);
dirtTexture.magFilter = NearestFilter;

export const glassTexture = new TextureLoader().load(glassImg);
glassTexture.magFilter = NearestFilter;

export const oakLogTexture = new TextureLoader().load(oakLogImg);
oakLogTexture.magFilter = NearestFilter;

export const oakPlanksTexture = new TextureLoader().load(oakPlanksImg);
oakPlanksTexture.magFilter = NearestFilter;

export const sandTexture = new TextureLoader().load(sandImg);
sandTexture.magFilter = NearestFilter;

export const snowTexture = new TextureLoader().load(snowImg);
snowTexture.magFilter = NearestFilter;

export const stoneBricksTexture = new TextureLoader().load(stoneBricksImg);
stoneBricksTexture.magFilter = NearestFilter;

export const moonTexture = new TextureLoader().load(moonImg);
moonTexture.magFilter = LinearFilter;
