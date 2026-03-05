// src/containers/home/index.tsx
import { Button } from "@/components/ui/button";
import { globalActions } from "@/containers/global/slice";
import NoDataAvailable from "@/shared/components/NoData";
import {
  openViewVaultExplorer,
  viewTXInExplorer,
} from "@/shared/utils/viewVaultInExplorer";
import { Play } from "lucide-react";
import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { GlobalSelectors } from "../global/selectors";

const HomePage = () => {
  const dispatch = useDispatch();
  const movieData = useSelector(GlobalSelectors.movieData);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const attachmentInfo = useSelector(GlobalSelectors.attachmentInfo);

  const handlePurchaseClick = () => {
    dispatch(globalActions.setIsPurchaseModalOpen(true));
  };

  const handlePlayVideo = () => {
    if (videoRef.current) {
      setIsVideoPlaying(true);
      videoRef.current.play();
    }
  };

  const handleViewVault = () => {
    try {
      openViewVaultExplorer();
    } catch (error) {
      console.error("Error opening vault explorer:", error);
      alert("Could not open vault explorer");
    }
  };

  const handleViewAttachmentTx = () => {
    try {
      const attachmentTxHash = attachmentInfo?.tx_hash;

      if (!attachmentTxHash || attachmentTxHash === "sample_tx_hash") {
        alert("No attachment transaction available to view");
        return;
      }

      viewTXInExplorer(attachmentTxHash);
    } catch (error) {
      console.error("Error opening attachment transaction:", error);
      alert("Could not open attachment transaction");
    }
  };

  if (!movieData) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-center">
          <p className="text-xl">Loading movie data...</p>
        </div>
      </div>
    );
  }

  const { movieInfo, video, images } = movieData;

  // Check if we're using test data
  if (movieInfo.title === "Test Data") {
    return <NoDataAvailable message="Movie Data Unavailable" />;
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="hero-section">
        {/* Background Image */}
        {images.length > 0 && (
          <div className="hero-bg">
            <img
              src={URL.createObjectURL(images[0].blob)}
              alt={movieInfo.title}
              className="hero-bg-image"
            />
            <div className="hero-overlay"></div>
          </div>
        )}

        <div className="hero-content">
          {/* Film Awards Laurels */}
          <div className="hero-laurels">
            {movieInfo.festivals.slice(0, 5).map((festival, index) => (
              <div key={index} className="laurel">
                <div className="laurel-circle">
                  <div className="laurel-text">
                    <div className="laurel-name">
                      {festival.name.split(" ")[0]}
                    </div>
                    <div className="laurel-award">{festival.award}</div>
                    <div className="laurel-year">{festival.year}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Main Title */}
          <div className="hero-title-section">
            <p className="hero-director-credit">
              A FILM BY {movieInfo.director.toUpperCase()}
            </p>
            <h1 className="hero-main-title">FOLLOWING</h1>
            <h1 className="hero-subtitle-name">Harry Belafonte</h1>
          </div>
        </div>
      </section>

      {/* Purchase Section - keeping your existing functionality */}
      <section className="purchase-section">
        <div className="container mx-auto px-4 text-center">
          <div className="purchase-content">
            <h3 className="purchase-title">Own a Piece of History</h3>
            <p className="purchase-description">
              Purchase fractions of this groundbreaking documentary about Harry
              Belafonte's legacy.
            </p>
            <div className="purchase-details">
              <div className="purchase-stat">
                <div className="stat-label">Available Fractions</div>
                <div className="stat-value">
                  {movieInfo.availableFractions.toLocaleString()} /{" "}
                  {movieInfo.totalFractions.toLocaleString()}
                </div>
              </div>
              <div className="purchase-stat">
                <div className="stat-label">Price per Fraction</div>
                <div className="stat-value">${movieInfo.pricePerFraction}</div>
              </div>
            </div>
            <Button
              onClick={handlePurchaseClick}
              className="purchase-cta-button"
            >
              Purchase Fractions
            </Button>
          </div>
        </div>
      </section>

      {/* Blockchain Verification Section */}
      <section className="verification-section">
        <div className="container mx-auto px-4 text-center">
          <h3 className="verification-title">Blockchain Verification</h3>
          <p className="verification-description">
            Verify the authenticity and ownership of this digital asset on the
            blockchain.
          </p>
          <div className="verification-buttons">
            <Button onClick={handleViewVault} className="verification-button">
              View Vault NFT
            </Button>
            <Button
              onClick={handleViewAttachmentTx}
              className="verification-button"
            >
              View Attachment Transaction
            </Button>
          </div>
        </div>
      </section>

      {/* Video Trailer Section */}
      {video && (
        <section className="trailer-section">
          <div className="container mx-auto px-4">
            <div className="trailer-container">
              <div className="trailer-header">
                <h2 className="trailer-title">
                  Following Harry's original end title song by{" "}
                  <span style={{ color: "var(--primary-color)" }}>
                    Aloe Blacc
                  </span>
                </h2>
              </div>

              <div className="video-player-container">
                <div className="video-poster-wrapper">
                  {!isVideoPlaying && images[0] && (
                    <img
                      src={URL.createObjectURL(images[0].blob)}
                      alt="Video Thumbnail"
                      className="video-poster-image"
                    />
                  )}
                  <video
                    ref={videoRef}
                    className="video-player"
                    controls={isVideoPlaying}
                    poster={
                      images[0]
                        ? URL.createObjectURL(images[0].blob)
                        : undefined
                    }
                    preload="metadata"
                    style={{ display: isVideoPlaying ? "block" : "none" }}
                  >
                    <source
                      src={URL.createObjectURL(video.blob)}
                      type="video/mp4"
                    />
                    Your browser does not support the video tag.
                  </video>
                </div>

                {!isVideoPlaying && (
                  <div className="video-overlay">
                    <div className="video-info">
                      <div className="video-title">Not On My Watch</div>
                      <div className="video-artist">Aloe Blacc</div>
                    </div>
                    <Button onClick={handlePlayVideo} className="play-button">
                      <Play className="w-6 h-6" />
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Director's Statement Quote */}
      <section className="quote-section bg-gray-100 text-black">
        <div className="container mx-auto px-4">
          <div className="quote-container">
            <div className="quote-mark-left">&ldquo;</div>
            <blockquote className="director-quote">
              <p>
                I try to envision playing out the rest of my life almost
                exclusively devoted to reflection but there is too much of the{" "}
                <span className="quote-highlight">work to be done</span>.
                Somewhere in this moment my soul, all that I have felt, all that
                I have experienced demanded me to ask,{" "}
                <span className="quote-highlight">what do you do now</span>.
              </p>
            </blockquote>
            <div className="quote-mark-right">&rdquo;</div>
            <footer className="quote-author">- HARRY BELAFONTE</footer>
          </div>
        </div>
      </section>

      {/* Director's Statement Section */}
      <section className="director-statement-section">
        <div className="container mx-auto px-4">
          <div className="director-content">
            <div className="director-text-section">
              <h2 className="director-heading">DIRECTOR'S STATEMENT</h2>

              <div className="director-quote-block">
                <p className="director-opening-quote">
                  "I try to envision playing out the rest of my life almost
                  exclusively devoted to reflection but there is too much of the
                  work to be done. Somewhere in this moment my soul, all that I
                  have felt, all that I have experienced demanded me to ask,
                  what do you do now."
                </p>
                <p className="quote-attribution">- Harry Belafonte</p>
              </div>

              <div className="director-body-text">
                <p>
                  These words, this plaintive plea, are spoken by Harry at the
                  end of Sing Your Song, the film I made about his life as an
                  artist and activist. The film's storyline began in 1927 and
                  ended in 2010 - at which point the next chapter,{" "}
                  <em>Following Harry</em> begins.
                </p>

                <p>
                  In 2011, Harry invited me to share space within his brand-new
                  office located on the top floor of the Martin Luther King
                  Building in Manhattan. In 2012, with the murder of Trayvon
                  Martin, I was given the ultimate vantage point of a first-hand
                  witness to Harry's quest to engage the most influential and
                  expansive minds of the youth, artists, and activists alike.
                  The questions Harry raised, the answers he unearthed and the
                  radical challenges he put forth as to where we are as a
                  nation, as a world, inspired and motivated the next generation
                  of leaders, creators and activists. I felt this could become a
                  blueprint for the future. At this point in Harry's life, I
                  recognized the film would also be a story of aging, of legacy,
                  of responsibility for what one leaves behind.
                </p>

                <p>
                  With Harry Belafonte's uniquely postmodern twist on history,
                  and his commitment to building a compassionate world,
                  Following Harry suggests that if we cannot position ourselves
                  to see history through our own present-day experience, then
                  how can we envision the future that we are determined to
                  change for the better?
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About the Film Section */}
      <section className="about-film-section">
        <div className="container mx-auto px-4">
          <div className="about-content">
            <h2 className="about-title">
              ABOUT
              <br />
              THE
              <br />
              FILM
            </h2>

            <div className="about-text">
              <p className="about-description">{movieInfo.longDescription}</p>

              <p className="about-cast">
                Following Harry, a film by Susanne Rostock (Sing Your Song), is
                an intimate documentary that chronicles the last twelve years of
                legendary Harry Belafonte's life, highlighting the
                artist-activist's enduring commitment to social justice. Fueled
                by his tremendous sense of urgency to inspire the next
                generation of entertainers and activists to stand for justice,
                the film provides a window into both his public endeavors and
                private moments, capturing his journey from the aftermath of the
                death of Trayvon Martin, to his engagements in the protests in
                Ferguson, the Women's March (which was created in his office),
                to the deep and profound conversations in his home about our
                present and future.
              </p>

              <p className="cast-list">
                <strong>Following Harry</strong> features{" "}
                {movieInfo.cast.slice(0, 8).join(", ")}, and many others who
                summon their own strengths to meet complex social issues with
                compassion, and a fierce determination to stand for justice.
                They all draw inspiration from Harry's experience and wisdom
                that their generation, with more talent, opportunity, and
                resources than any before them, must understand that they are
                "the gatekeepers of truth".
              </p>

              <p className="film-message">
                The film is a passionate, powerful witness to Harry's commitment
                to building a better and more empathetic world. It is also a
                story of aging, legacy, and taking responsibility for what one
                leaves behind. Harry goes beyond stating that the past is doomed
                to be repeated by those who do not understand it, to ask: If we
                cannot position ourselves to see and translate history through
                our own present-day experience, then how can we envision the
                future that we are rushing so quickly to embrace? The film
                ultimately amplifies Harry's belief that "each generation must
                be responsible for itself. All I can do is leave behind the
                crumbs of my experience. I have a trail that you can follow, if
                you find value in it, pick it up and if you don't, bring
                something better."
              </p>
            </div>
          </div>

          {/* Embedded Video Trailer */}
          <div className="trailer-embed">
            <div className="embed-container">
              <div className="embed-placeholder">
                <div className="embed-title">
                  Following Harry (Official Trailer) - Harry Belafonte
                  Documentary
                </div>
                <div className="embed-controls">
                  <button className="embed-watch-later">Watch Later</button>
                  <button className="embed-share">Share</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Second Quote Section */}
      <section className="quote-section-two">
        <div className="container mx-auto px-4">
          <div className="quote-two-content">
            <div className="quote-two-text">
              <div className="quote-mark-large">&ldquo;</div>
              <blockquote className="quote-two-main">
                I expressed my desire for the next generation to take my
                experiences freely, to{" "}
                <span className="quote-highlight-orange">learn</span> from them,
                or to bring something better to move the cause of fighting
                injustice forward.
              </blockquote>
              <div className="quote-mark-large-right">&rdquo;</div>
              <footer className="quote-two-author">- HARRY BELAFONTE</footer>
            </div>

            {/* Harry's Portrait */}
            {images.length > 2 && (
              <div className="quote-two-image">
                <img
                  src={URL.createObjectURL(images[2]?.blob || images[0].blob)}
                  alt="Harry Belafonte Portrait"
                  className="quote-portrait"
                />
              </div>
            )}
          </div>
        </div>

        {/* About The Film Footer */}
        <div className="about-film-footer">
          <div className="container mx-auto px-4">
            <div className="footer-content">
              <h3 className="footer-about-title">
                ABOUT
                <br />
                THE
                <br />
              </h3>
              <p className="footer-description">
                Following Harry, a film by Susanne Rostock (Sing Your Song), is
                an intimate documentary that chronicles the last twelve years of
                legendary Harry Belafonte's life, highlighting the
                artist-activist's enduring commitment to social justice. Fueled
                by his tremendous sense of urgency to inspire the next
                generation of entertainers and activists to stand for justice,
                the film provides a window into both his public endeavors and
                private moments, capturing his journey from the aftermath of the
                death of Trayvon Martin, to his engagements in the protests in
                Ferguson, the Women's March (which was created in his office),
                to the deeply and profound conversations in his home. The film
                ultimately amplifies Harry's belief that "each generation must
                be responsible for itself. All I can do is leave behind the
                crumbs of my experience. I have a trail that you can follow, if
                you find value in it, pick it up and if you don't, bring
                something better."
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
