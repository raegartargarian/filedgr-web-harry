// src/containers/global/saga.ts
import JSONFile from "@/json/ledger.json";
import { call, put, select, takeLatest } from "redux-saga/effects";
import { GlobalSelectors } from "./selectors";
import { globalActions } from "./slice";
import { GlobalState, MovieInfo } from "./types";

// Local fixture imports
import heroImage from "@/shared/fixtures/HB+Clip+1+02-40.jpg";
import sceneImage1 from "@/shared/fixtures/Screen+Shot+2024-04-01+at+3.31.31+PM.jpg";
import sceneImage2 from "@/shared/fixtures/Screen+Shot+2024-04-01+at+4.26.55+PM.jpg";
import videoFile from "@/shared/fixtures/Harry.mp4";

function* fetchData(): any {
  try {
    // Read the json file
    const data = JSONFile as GlobalState["data"];
    yield put(globalActions.setData(data));

    // After setting data, trigger movie data fetch
    yield put(globalActions.fetchMovieData());
  } catch (error) {
    console.error("Error in fetchData:", error);
  }
}

async function fetchAsBlob(url: string): Promise<Blob> {
  const response = await fetch(url);
  return response.blob();
}

function* fetchMovieData(): any {
  try {
    // Create movie info object based on Following Harry
    const movieInfo: MovieInfo = {
      title: "Following Harry",
      director: "Susanne Rostock",
      year: 2024,
      duration: "90 minutes",
      genre: "Documentary",
      description:
        "An intimate documentary chronicling the last twelve years of legendary Harry Belafonte's life.",
      longDescription:
        "Following Harry, a film by Susanne Rostock (Sing Your Song), is an intimate documentary that chronicles the last twelve years of legendary Harry Belafonte's life, highlighting the artist-activist's enduring commitment to social justice. Fueled by his tremendous sense of urgency to inspire the next generation of entertainers and activists to stand for justice, the film provides a window into both his public endeavors and private moments, capturing his journey from the aftermath of the death of Trayvon Martin, to his engagements in the protests in Ferguson, the Women's March (which was created in his office), to the deeply and profound conversations in his home.",
      cast: [
        "Harry Belafonte",
        "Angela Davis",
        "Aloe Blacc",
        "Carmen Perez",
        "Chuck D",
        "Gina Belafonte",
        "Jamie Foxx",
        "Jesse Williams",
        "Kerry Kennedy",
        "Matt Post",
        "Phillip Agnew",
        "Rod Starz",
        "Rosario Dawson",
        "Sean Pica",
        "Talib Kweli",
      ],
      festivals: [
        { name: "SIDE Film Festival", award: "Official Selection", year: 2024 },
        {
          name: "Cleveland International Film Festival",
          award: "Student Choice Award",
          year: 2024,
          category: "Best Feature",
        },
        {
          name: "Santa Barbara International Film Festival",
          award: "Official Selection",
          year: 2024,
        },
        { name: "Tribeca Festival", award: "Official Selection", year: 2024 },
        {
          name: "Bentonville Film Festival",
          award: "Official Selection",
          year: 2024,
        },
        {
          name: "Sedona International Film Festival",
          award: "Official Selection",
          year: 2024,
        },
        {
          name: "Pan African Film Festival",
          award: "Official Selection",
          year: 2024,
        },
        {
          name: "Global Peace Film Festival",
          award: "Official Selection",
          year: 2024,
        },
        {
          name: "Human Rights Film Festival",
          award: "Official Selection",
          year: 2024,
        },
      ],
      quotes: [
        {
          text: "I expressed my desire for the next generation to take my experiences freely, to learn from them, or to bring something better to move the cause of fighting injustice forward.",
          author: "Harry Belafonte",
        },
        {
          text: "I try to envision playing out the rest of my life almost exclusively devoted to reflection but there is too much of the work to be done. Somewhere in this moment my soul, all that I have felt, all that I have experienced demanded me to ask, what do you do now.",
          author: "Harry Belafonte",
        },
      ],
      totalFractions: 10000,
      pricePerFraction: 2000,
      availableFractions: 7500,
    };

    // Load local fixture files as Blobs
    const [heroBlob, scene1Blob, scene2Blob, videoBlob]: Blob[] = yield call(
      () =>
        Promise.all([
          fetchAsBlob(heroImage),
          fetchAsBlob(sceneImage1),
          fetchAsBlob(sceneImage2),
          fetchAsBlob(videoFile),
        ])
    );

    const movieData: {
      movieInfo: MovieInfo;
      video: { name: string; blob: Blob } | null;
      images: { name: string; blob: Blob }[];
      documents: { name: string; blob: Blob }[];
    } = {
      movieInfo,
      video: { name: "Harry.mp4", blob: videoBlob },
      images: [
        { name: "HB Clip 1 02-40.jpg", blob: heroBlob },
        { name: "Screen Shot 2024-04-01 at 3.31.31 PM.jpg", blob: scene1Blob },
        { name: "Screen Shot 2024-04-01 at 4.26.55 PM.jpg", blob: scene2Blob },
      ],
      documents: [],
    };

    // Set the movie data in the global state
    yield put(globalActions.setMovieData(movieData));
  } catch (error) {
    console.error("Error in fetchMovieData:", error);
  }
}

function* logOut(): any {
  try {
    const authData = (yield select(
      GlobalSelectors.authData
    )) as GlobalState["authData"];
    if (authData) {
      yield call(authData.logout);
    }
  } catch (error) {
    console.log("error in logOut", error);
  }
}

export function* globalSaga() {
  yield takeLatest(globalActions.fetchData, fetchData);
  yield takeLatest(globalActions.fetchMovieData, fetchMovieData);
  yield takeLatest(globalActions.logOut, logOut);
}
