// =====================
// VARIABLES
// =====================
let astronautX = 150;
let astronautY = 400;
let speed = 2; // EDIT 6: gives astronaut lower gravity feel

// Obstacles array — each has x, y, w, h
let obstacles = [];
let obstacleTimer = 0;
let obstacleInterval = 120; // frames between spawns
let obstaclesPerWave = 1;
let nextObstacleIncreaseAt = 400;
let baseRevealX = null;
let baseRevealStarted = false;
let removedFinalTwoObstacles = false;

let airSupply = 100;
let statusText = "STABLE";
let distance = 1500;
let startingDistance = distance;
let distanceBarDisplay = 0;
const DISTANCE_DRAIN_PER_SECOND = 30;
let lowAirWarningPlayed = false;
let lowAirWarningTextStartMs = 0;
let lowAirWarningTextUntilMs = 0;

let gameSpeed = 5;

let activeEffectStartMs = 0;
const ACTIVE_EFFECT_DURATION_MS = 15000; // 15 seconds

let stars = [];
let airPulses = [];
let alienProjectiles = [];
let airBubbles = [];
let level2AirBubblesSpawned = 0;
let lastAirDrain = 0;

let blinkFramesLeft = 0;
const BLINK_TOGGLE_EVERY = 4; // frames per on/off switch (higher = slower blink)
const BLINK_TOGGLES = 4; // 4 toggles = 2 full blinks
let hitCooldownFrames = 0;
let cheatPanelVisible = false;
let currentMission = 1;
let level2IntroActive = false;
let level3EntryAnimationActive = false;
let level3EntryAnimationPhase = "walk";
let level3EntryAnimationStartMs = 0;
let level3EntryWalkTargetX = 0;
let level3EntryJumpTargetX = 0;
let level3EntryBaseY = 0;


// Game states: "start", "playing", "paused", "win", "lose"
let gameState = "start";
let showTutorialMessage = false;
const TUTORIAL_MESSAGE_1 = "Astronaut, this is Mission Control.";
const TUTORIAL_MESSAGE_2 =
  "Your trajectory to Mars looks good, but we have some bad news.";
const TUTORIAL_MESSAGE_3 =
  "We've detected a leak in your suit. This means you'll be running out of air much faster.";
const TUTORIAL_MESSAGE_4 =
  "Don't worry, we'll further guide you after touch-down.";
const TUTORIAL_MESSAGE_5 = "Astronaut, you are clear for landing!";
const TUTORIAL_TYPE_MS_PER_CHAR = 45;
const COPY_BUTTON_W = 122;
const COPY_BUTTON_H = 42;
const COPY_BUTTON_Y = 520;
const FINAL_BUTTON_LABEL = "Roger that!";
const FINAL_BUTTON_PADDING_X = 20;
const START_ROCKET_SIZE = 300;
const POST_LANDING_MESSAGE =
  "Great touchdown, Astronaut! Clear to commence post-landing checklist?";
const POST_LANDING_BUTTON_LABEL = "Clear!";
const POST_LANDING_BUTTON_H = 42;
const POST_LANDING_BUTTON_PADDING_X = 20;
const AIR_SUPPLY_PROMPT_MESSAGE = "Air supply Display?";
const NAVIGATION_PROMPT_MESSAGE = "Navigation Display?";
const STATUS_PROMPT_MESSAGE = "Status Display?";
const CHECKLIST_COMPLETE_MESSAGE =
  "Checklist complete. Clear to check thruster control?";
const THRUSTER_CONTROL_MESSAGE =
  "Press the W key to thrust up, and the S key to thrust down.";
const THRUSTER_COMPLETE_MESSAGE =
  "Thruster check complete. A few final reminders, listen carefully, Astronaut.";
const COLLISION_REMINDER_MESSAGE =
  "Avoid collisions with obstacles, they will deplete your air even faster.";
const STARDUST_WARNING_MESSAGE =
  "Watch out for the floating stardust, its effects are incredibly unpredictable.";
const OXYGEN_WARNING_MESSAGE =
  "Above all, reach the base before your oxygen runs out!";
const FINAL_SIGNOFF_MESSAGE =
  "Good luck out there, Astronaut. Mission Control over and out.";
const JUST_IN_TIME_MESSAGE = "Just in time, Astronaut!";
const LEVEL2_WELCOME_MESSAGE = "Welcome to Jupiter, Astronaut!";
const LEVEL3_WELCOME_MESSAGE =
  "Great job, Astronaut! You've made it to Saturn.";
const LEVEL3_CRYSTAL_MESSAGE =
  "This is an incredibly crystal-dense planet, so navigate carefully.";
const LEVEL3_BACKUP_THRUSTER_MESSAGE =
  "In the event of primary thruster failure, use your backup thrusters.";
const LEVEL3_BACKUP_CHECK_MESSAGE = "Clear to check backup thrusters?";
const LEVEL3_TRACKPAD_MESSAGE =
  "To thrust up, press down on the trackpad. To freefall, let go.";
const LEVEL3_DEBRIS_SHIELD_MESSAGE =
  "Finally, in case of falling crystal debris, deploy your defense shield.";
const LEVEL3_GOOD_LUCK_MESSAGE = "Good luck, Astronaut!";
const LEVEL3_THRUSTER_SWITCH_MESSAGE = "Switch to backup thrusters!";
const LEVEL2_LIFE_MESSAGE =
  "We've detected extraterrestrial life, but hostility is unknown.";
const LEVEL2_SHIELD_MESSAGE = "Clear to check defence shield?";
const LEVEL2_SHIELD_ACTIVATE_MESSAGE =
  "Press and hold the D key to activate shield.";
const LEVEL2_SHIELD_COMPLETE_MESSAGE =
  "Defence shield check complete! Remember, this will only protect you against small projectiles.";
const LEVEL2_AIR_POCKET_MESSAGE =
  "Collect the pockets of air, they will replenish the oxygen you lose from hitting toxic clouds.";
const LEVEL2_MISSION_START_MESSAGE =
  "You are clear to start your missionl, Astronaut.";
const TOUCHDOWN_WIN_DELAY_MS = 2000;
const TOUCHDOWN_WIN_FADE_MS = 1000;
let tutorialMessageStartMs = 0;
let tutorialMessageStep = 1;
let justInTimeMessageStartMs = 0;
let touchdownWinFadeActive = false;
let touchdownWinFadeStartMs = 0;
let rocketBaseYDisplay = 300;
let launchTransitionActive = false;
let fadeInFromBlack = false;
let screenFadeAlpha = 0;
let launchRocketX = 0;
let launchRocketY = 300;
let gameplayFrozen = false;
let postLandingBriefingActive = false;
let postLandingBriefingStartMs = 0;
let airSupplyPromptActive = false;
let airSupplyPromptStartMs = 0;
let navigationPromptActive = false;
let navigationPromptStartMs = 0;
let statusPromptActive = false;
let statusPromptStartMs = 0;
let checklistCompletePromptActive = false;
let checklistCompletePromptStartMs = 0;
let thrusterControlPromptActive = false;
let thrusterControlPromptStartMs = 0;
let thrusterUpPressed = false;
let thrusterDownPressed = false;
let thrusterCompletePromptActive = false;
let thrusterCompletePromptStartMs = 0;
let collisionReminderPromptActive = false;
let collisionReminderPromptStartMs = 0;
let stardustWarningPromptActive = false;
let stardustWarningPromptStartMs = 0;
let oxygenWarningPromptActive = false;
let oxygenWarningPromptStartMs = 0;
let finalSignoffPromptActive = false;
let finalSignoffPromptStartMs = 0;
let wasGameplayFrozenLastFrame = false;
let frozenAstronautBaseY = 400;
let level2IntroMessageStartMs = 0;
let level2IntroStep = 1;
let level2ShieldKeyPressed = false;
let level3TrackpadPressed = false;
let level3TrackpadReleased = false;
let level3ThrusterSwitchStartMs = 0;

//Sound
let bgMusic;
let bgMusicJupiter;
let bgMusicSaturn;
let hitSound;
let boostUpSound;
let mc1Sound;
let mc2Sound;
let mc3Sound;
let mc4Sound;
let mc5Sound;
let mc6Sound;
let mc7Sound;
let mc8Sound;
let mc9Sound;
let mc10Sound;
let mc11Sound;
let mc12Sound;
let mc13Sound;
let mc14Sound;
let mc15Sound;
let mc16Sound;
let mc17Sound;
let mc18Sound;
let l2mc1Sound;
let l2mc2Sound;
let l2mc3Sound;
let l2mc4Sound;
let l2mc5Sound;
let l2mc6Sound;
let l2mc7Sound;
let l3mc1Sound;
let l3mc2Sound;
let l3mc3Sound;
let l3mc4Sound;
let l3mc5Sound;
let l3mc6Sound;
let l3mc7Sound;
let l3mc8Sound;
let mcWarningSound;
let bubblePickupSound;
let playedLoseCue = false;
let playedWinCue = false;
let currentBgMusic = null;

//Images
// Image assets
let imgDefaultPose;
let imgCelebratoryPose;
let imgDeathPose;
let imgMarsRock1;
let imgMarsRock2;
let imgMarsRock3;
let imgMarsOrb;
let imgSaturnOrb;
let imgOrangeStardust;
let imgPinkStardust;
let imgBigClearCrystal;
let imgBlackCrystal;
let imgBlackSmallCrystal;
let imgClearCrystal;
let imgGreenBigCrystal;
let imgGreenCrystal;
let imgGreenRockCrystal;
let imgGreenSmallCrystal;
let imgPurpleBigCrystal;
let imgPurpleCrystal;
let imgPurpleSmallCrystal;
let imgVolcano1;
let imgVolcano2;
let imgRocket2;
let imgBase;
let imgAlien;
let imgCloud1;
let imgCloud2;
let imgCrystalWall;
let imgCrystalRock;
let imgCrystalSmall1;
let imgCrystalSmall2;
let imgFallingCrystal1;
let imgFallingCrystal2;

// Rock images array
let rockImages = [];
let obstacleAlphaMasks = new Map();
let bgPlanets = [];

//stardust
let stardustParticles = [];
let stardustTimer = 0;
let stardustInterval = 170;
// Values: null | "slow" | "spin" | "shieldFailure" | "thrusterFailure"
let activeEffect = null;
// Spin angle accumulates while the "spin" effect is active
let spinAngle = 0;
// How much the spin effect rotates the astronaut per frame (radians)
const SPIN_RATE = 0.08;
// Slow effect multiplier applied to astronautY movement
const SLOW_MULT = 0.4;
const SPAWN_CUTOFF_DISTANCE = 225;
const NO_CLOUD_OR_STARDUST_DISTANCE = 150;
// Obstacle Y positions (3 heights): ground, mid, high
const OBS_HEIGHTS = [380, 235, 70];
const OBSTACLE_ALPHA_HIT_THRESHOLD = 20;
const BASE_REVEAL_DISTANCE = 150;
const ALIEN_W = 28;
const ALIEN_H = 28;
const ALIEN_Y = 500 - ALIEN_H;
const ALIEN_SPEED_MULT = 1.25;
const ALIEN_THROW_MIN_FRAMES = 70;
const ALIEN_THROW_MAX_FRAMES = 140;
const ALIEN_ROCK_RADIUS = 7;
const ALIEN_ROCK_SPEED = 6;
const BORDER_CRYSTAL_DROP_CHANCE = 0.003;
const CRYSTAL_SHARD_RADIUS = 6;
const SHIELD_RADIUS = 65;
const AIR_SUPPLY_STEP = 8;
const LEVEL2_TOTAL_AIR_BUBBLES = 4;
const LEVEL2_AIR_BUBBLE_TRIGGERS = [1400, 1050, 700, 350];
const AIR_BUBBLE_RADIUS = 14;
const AIR_BUBBLE_SPEED_MULT = 0.9;

// =====================
// AUDIO ASSETS
// =====================
function preload() {
  //sound
  bgMusic = loadSound("assets/sounds/background_music.mp3");
  bgMusicJupiter = loadSound("assets/sounds/background_music_Jupiter.mp3");
  bgMusicSaturn = loadSound("assets/sounds/background_music_Saturn.mp3");
  hitSound = loadSound("assets/sounds/hit_obstacle_sound_effect.mp3");
  boostUpSound = loadSound("assets/sounds/boost_up_sound_effect.mp3");
  mc1Sound = loadSound("assets/sounds/MC1.mp3");
  mc2Sound = loadSound("assets/sounds/MC2.mp3");
  mc3Sound = loadSound("assets/sounds/MC3.mp3");
  mc4Sound = loadSound("assets/sounds/MC4.mp3");
  mc5Sound = loadSound("assets/sounds/MC5.mp3");
  mc6Sound = loadSound("assets/sounds/MC6.mp3");
  mc7Sound = loadSound("assets/sounds/MC7.mp3");
  mc8Sound = loadSound("assets/sounds/MC8.mp3");
  mc9Sound = loadSound("assets/sounds/MC9.mp3");
  mc10Sound = loadSound("assets/sounds/MC10.mp3");
  mc11Sound = loadSound("assets/sounds/MC11.mp3");
  mc12Sound = loadSound("assets/sounds/MC12.mp3");
  mc13Sound = loadSound("assets/sounds/MC13.mp3");
  mc14Sound = loadSound("assets/sounds/MC14.mp3");
  mc15Sound = loadSound("assets/sounds/MC15.mp3");
  mc16Sound = loadSound("assets/sounds/MC16.mp3");
  mc17Sound = loadSound("assets/sounds/MC17.mp3");
  mc18Sound = loadSound("assets/sounds/MC18.mp3");
  l2mc1Sound = loadSound("assets/sounds/L2MC1.mp3");
  l2mc2Sound = loadSound("assets/sounds/L2MC2.mp3");
  l2mc3Sound = loadSound("assets/sounds/L2MC3.mp3");
  l2mc4Sound = loadSound("assets/sounds/L2MC4.mp3");
  l2mc5Sound = loadSound("assets/sounds/L2MC5.mp3");
  l2mc6Sound = loadSound("assets/sounds/L2MC6.mp3");
  l2mc7Sound = loadSound("assets/sounds/L2MC7.mp3");
  l3mc1Sound = loadSound("assets/sounds/L3MC1.mp3");
  l3mc2Sound = loadSound("assets/sounds/L3MC2.mp3");
  l3mc3Sound = loadSound("assets/sounds/L3MC3.mp3");
  l3mc4Sound = loadSound("assets/sounds/L3MC4.mp3");
  l3mc5Sound = loadSound("assets/sounds/L3MC5.mp3");
  l3mc6Sound = loadSound("assets/sounds/L3MC6.mp3");
  l3mc7Sound = loadSound("assets/sounds/L3MC7.mp3");
  l3mc8Sound = loadSound("assets/sounds/L3MC8.mp3");
  mcWarningSound = loadSound("assets/sounds/MCwarning.mp3");
  bubblePickupSound = loadSound("assets/sounds/sound_effect_bubble.mp3");

  //images
  imgDefaultPose = loadImage("assets/image/defaultpose.png");
  imgCelebratoryPose = loadImage("assets/image/celebratorypose.png");
  imgDeathPose = loadImage("assets/image/deathpose.png");
  imgMarsRock1 = loadImage("assets/image/marsrock1.png");
  imgMarsRock2 = loadImage("assets/image/marsrock2.png");
  imgMarsRock3 = loadImage("assets/image/marsrock3.png");
  imgMarsOrb = loadImage("assets/image/marsorb.png");
  imgSaturnOrb = loadImage("assets/image/saturnorb.png");
  imgOrangeStardust = loadImage("assets/image/orangestardust.png");
  imgPinkStardust = loadImage("assets/image/pinkstardust.avif");
  imgBigClearCrystal = loadImage("assets/image/bigclearcrystal.png");
  imgBlackCrystal = loadImage("assets/image/blackcrystal.png");
  imgBlackSmallCrystal = loadImage("assets/image/blacksmallcrystal.png");
  imgClearCrystal = loadImage("assets/image/clearcrystal.png");
  imgGreenBigCrystal = loadImage("assets/image/greenbigcrystal.png");
  imgGreenCrystal = loadImage("assets/image/greencrystal.png");
  imgGreenRockCrystal = loadImage("assets/image/greenrockcrystal.png");
  imgGreenSmallCrystal = loadImage("assets/image/greensmallcrystal.png");
  imgPurpleBigCrystal = loadImage("assets/image/purplebigcrystal.png");
  imgPurpleCrystal = loadImage("assets/image/purplecrystal.png");
  imgPurpleSmallCrystal = loadImage("assets/image/purplesmallcrystal.png");
  imgVolcano1 = loadImage("assets/image/volcanoe1.png");
  imgVolcano2 = loadImage("assets/image/volcanoe2.png");
  imgRocket2 = loadImage("assets/image/rocket2.png");
  imgBase = loadImage("assets/image/base.png");
  imgAlien = loadImage("assets/image/alien.png");
  imgCloud1 = loadImage("assets/image/cloud_1.png");
  imgCloud2 = loadImage("assets/image/cloud_2.png"); 
  imgCrystalWall = loadImage("assets/image/Crystals_wall.png");
  imgCrystalRock = loadImage("assets/image/rock.png");
  imgCrystalSmall1 = loadImage("assets/image/small_rock.png");
  imgCrystalSmall2 = loadImage("assets/image/small_rock_2.png.png");
  imgFallingCrystal1 = loadImage("assets/image/obstacles_rock_1.png");
  imgFallingCrystal2 = loadImage("assets/image/obstacles_rock_2.png");
}

// Plays the hit SFX — cloneNode lets it overlap itself on rapid hits
function sfxHit() {
  if (hitSound) {
    hitSound.setVolume(0.2);
    hitSound.play();
  }
}

function sfxBoostUp() {
  if (!boostUpSound) return;

  if (boostUpSound.isPlaying()) {
    boostUpSound.stop();
  }
  boostUpSound.setVolume(0.05);
  boostUpSound.play();
}

function sfxMC1() {
  if (!mc1Sound) return;

  // Restart the clip each time tutorial relay begins.
  if (mc1Sound.isPlaying()) {
    mc1Sound.stop();
  }
  mc1Sound.play();
}

function sfxMC2() {
  if (!mc2Sound) return;

  if (mc2Sound.isPlaying()) {
    mc2Sound.stop();
  }
  mc2Sound.play();
}

function sfxMC3() {
  if (!mc3Sound) return;

  if (mc3Sound.isPlaying()) {
    mc3Sound.stop();
  }
  mc3Sound.play();
}

function sfxMC4() {
  if (!mc4Sound) return;

  if (mc4Sound.isPlaying()) {
    mc4Sound.stop();
  }
  mc4Sound.play();
}

function sfxMC5() {
  if (!mc5Sound) return;

  if (mc5Sound.isPlaying()) {
    mc5Sound.stop();
  }
  mc5Sound.play();
}

function sfxMC6() {
  if (!mc6Sound) return;

  if (mc6Sound.isPlaying()) {
    mc6Sound.stop();
  }
  mc6Sound.play();
}

function sfxMC7() {
  if (!mc7Sound) return;

  if (mc7Sound.isPlaying()) {
    mc7Sound.stop();
  }
  mc7Sound.play();
}

function sfxMC8() {
  if (!mc8Sound) return;

  if (mc8Sound.isPlaying()) {
    mc8Sound.stop();
  }
  mc8Sound.play();
}

function sfxMC9() {
  if (!mc9Sound) return;

  if (mc9Sound.isPlaying()) {
    mc9Sound.stop();
  }
  mc9Sound.play();
}

function sfxMC10() {
  if (!mc10Sound) return;

  if (mc10Sound.isPlaying()) {
    mc10Sound.stop();
  }
  mc10Sound.play();
}

function sfxMC11() {
  if (!mc11Sound) return;

  if (mc11Sound.isPlaying()) {
    mc11Sound.stop();
  }
  mc11Sound.play();
}

function sfxMC12() {
  if (!mc12Sound) return;

  if (mc12Sound.isPlaying()) {
    mc12Sound.stop();
  }
  mc12Sound.play();
}

function sfxMC13() {
  if (!mc13Sound) return;

  if (mc13Sound.isPlaying()) {
    mc13Sound.stop();
  }
  mc13Sound.play();
}

function sfxMC14() {
  if (!mc14Sound) return;

  if (mc14Sound.isPlaying()) {
    mc14Sound.stop();
  }
  mc14Sound.play();
}

function sfxMC15() {
  if (!mc15Sound) return;

  if (mc15Sound.isPlaying()) {
    mc15Sound.stop();
  }
  mc15Sound.play();
}

function sfxMC16() {
  if (!mc16Sound) return;

  if (mc16Sound.isPlaying()) {
    mc16Sound.stop();
  }
  mc16Sound.play();
}

function sfxMC17() {
  if (!mc17Sound) return;

  if (mc17Sound.isPlaying()) {
    mc17Sound.stop();
  }
  mc17Sound.play();
}

function sfxMC18() {
  if (!mc18Sound) return;

  if (mc18Sound.isPlaying()) {
    mc18Sound.stop();
  }
  mc18Sound.play();
}

function sfxL2MC1() {
  if (!l2mc1Sound) return;

  if (l2mc1Sound.isPlaying()) {
    l2mc1Sound.stop();
  }
  l2mc1Sound.play();
}

function sfxL2MC2() {
  if (!l2mc2Sound) return;

  if (l2mc2Sound.isPlaying()) {
    l2mc2Sound.stop();
  }
  l2mc2Sound.play();
}

function sfxL2MC3() {
  if (!l2mc3Sound) return;

  if (l2mc3Sound.isPlaying()) {
    l2mc3Sound.stop();
  }
  l2mc3Sound.play();
}

function sfxL2MC4() {
  if (!l2mc4Sound) return;

  if (l2mc4Sound.isPlaying()) {
    l2mc4Sound.stop();
  }
  l2mc4Sound.play();
}

function sfxL2MC5() {
  if (!l2mc5Sound) return;

  if (l2mc5Sound.isPlaying()) {
    l2mc5Sound.stop();
  }
  l2mc5Sound.play();
}

function sfxL2MC6() {
  if (!l2mc6Sound) return;

  if (l2mc6Sound.isPlaying()) {
    l2mc6Sound.stop();
  }
  l2mc6Sound.play();
}

function sfxL2MC7() {
  if (!l2mc7Sound) return;

  if (l2mc7Sound.isPlaying()) {
    l2mc7Sound.stop();
  }
  l2mc7Sound.play();
}

function sfxL3MC1() {
  if (!l3mc1Sound) return;

  if (l3mc1Sound.isPlaying()) {
    l3mc1Sound.stop();
  }
  l3mc1Sound.play();
}

function sfxL3MC2() {
  if (!l3mc2Sound) return;

  if (l3mc2Sound.isPlaying()) {
    l3mc2Sound.stop();
  }
  l3mc2Sound.play();
}

function sfxL3MC3() {
  if (!l3mc3Sound) return;

  if (l3mc3Sound.isPlaying()) {
    l3mc3Sound.stop();
  }
  l3mc3Sound.play();
}

function sfxL3MC4() {
  if (!l3mc4Sound) return;

  if (l3mc4Sound.isPlaying()) {
    l3mc4Sound.stop();
  }
  l3mc4Sound.play();
}

function sfxL3MC5() {
  if (!l3mc5Sound) return;

  if (l3mc5Sound.isPlaying()) {
    l3mc5Sound.stop();
  }
  l3mc5Sound.play();
}

function sfxL3MC6() {
  if (!l3mc6Sound) return;

  if (l3mc6Sound.isPlaying()) {
    l3mc6Sound.stop();
  }
  l3mc6Sound.play();
}

function sfxL3MC7() {
  if (!l3mc7Sound) return;

  if (l3mc7Sound.isPlaying()) {
    l3mc7Sound.stop();
  }
  l3mc7Sound.play();
}

function sfxL3MC8() {
  if (!l3mc8Sound) return;

  if (l3mc8Sound.isPlaying()) {
    l3mc8Sound.stop();
  }
  l3mc8Sound.play();
}

function level3TrackpadControlsReady() {
  return (
    level2IntroActive &&
    currentMission === 3 &&
    gameState === "playing" &&
    level2IntroStep === 5 &&
    (!l3mc5Sound || !l3mc5Sound.isPlaying())
  );
}

function level3TrackpadCheckReady() {
  return (
    level2IntroActive &&
    currentMission === 3 &&
    gameState === "playing" &&
    ((level2IntroStep === 5 && (!l3mc5Sound || !l3mc5Sound.isPlaying())) ||
      (level2IntroStep === 6 && (!l3mc6Sound || !l3mc6Sound.isPlaying())))
  );
}

function sfxMCWarning() {
  if (!mcWarningSound) return;

  if (mcWarningSound.isPlaying()) {
    mcWarningSound.stop();
  }
  mcWarningSound.play();
}

function sfxBubblePickup() {
  if (!bubblePickupSound) return;

  if (bubblePickupSound.isPlaying()) {
    bubblePickupSound.stop();
  }
  bubblePickupSound.setVolume(0.2);
  bubblePickupSound.play();
}

// Stops background music and resets it to the beginning
function stopMusic() {
  if (bgMusic && (bgMusic.isPlaying() || bgMusic.isPaused())) {
    bgMusic.stop();
  }
  if (
    bgMusicJupiter &&
    (bgMusicJupiter.isPlaying() || bgMusicJupiter.isPaused())
  ) {
    bgMusicJupiter.stop();
  }
  if (
    bgMusicSaturn &&
    (bgMusicSaturn.isPlaying() || bgMusicSaturn.isPaused())
  ) {
    bgMusicSaturn.stop();
  }
  currentBgMusic = null;
}

function pauseMusic() {
  if (currentBgMusic && currentBgMusic.isPlaying()) {
    currentBgMusic.pause();
  }
}

function resumeMusic() {
  if (!currentBgMusic) return;

  if (currentBgMusic.isPaused()) {
    currentBgMusic.play();
    return;
  }

  if (!currentBgMusic.isPlaying()) {
    currentBgMusic.setVolume(0.4);
    currentBgMusic.loop();
  }
}

function playBackgroundTrack(track, restartFromStart = false) {
  if (!track) return;

  if (
    !restartFromStart &&
    currentBgMusic === track &&
    (track.isPlaying() || track.isPaused())
  ) {
    if (track.isPaused()) {
      track.play();
    }
    return;
  }

  stopMusic();
  currentBgMusic = track;
  currentBgMusic.setVolume(0.4);
  currentBgMusic.loop();
}

function restartMusic() {
  playBackgroundTrack(bgMusic);
}

// =====================
// SETUP
// =====================
function setup() {
  createCanvas(1200, 600);
  imageMode(CENTER);

  // Fill lookup arrays after preload
  rockImages = [imgMarsRock1, imgMarsRock2, imgMarsRock3];
  for (let img of rockImages) {
    cacheObstacleAlphaMask(img);
  }

  for (let i = 0; i < 50; i++) {
    stars.push({ x: random(width), y: random(height) });
  }

  playBackgroundTrack(bgMusic);

  spawnObstacle();
}

function cacheObstacleAlphaMask(img) {
  if (!img || obstacleAlphaMasks.has(img)) return;

  img.loadPixels();

  let px = img.pixels;
  let alpha = new Uint8ClampedArray(img.width * img.height);
  for (let i = 0, p = 3; i < alpha.length; i++, p += 4) {
    alpha[i] = px[p];
  }

  obstacleAlphaMasks.set(img, {
    width: img.width,
    height: img.height,
    alpha,
  });
}

function obstaclePixelIsOpaqueAtWorld(o, worldX, worldY) {
  if (!o || !o.img || o.w <= 0 || o.h <= 0) return false;

  let mask = obstacleAlphaMasks.get(o.img);
  if (!mask) return false;

  let u = floor(((worldX - o.x) / o.w) * mask.width);
  let v = floor(((worldY - o.y) / o.h) * mask.height);

  if (u < 0 || u >= mask.width || v < 0 || v >= mask.height) return false;

  let a = mask.alpha[v * mask.width + u];
  return a >= OBSTACLE_ALPHA_HIT_THRESHOLD;
}

function obstacleHitAstronaut(o) {
  // Broad phase first: reject quickly when rectangles do not overlap.
  let ax1 = astronautX;
  let ay1 = astronautY;
  let ax2 = astronautX + 50;
  let ay2 = astronautY + 80;

  let ox1 = o.x;
  let oy1 = o.y;
  let ox2 = o.x + o.w;
  let oy2 = o.y + o.h;

  let left = max(ax1, ox1);
  let right = min(ax2, ox2);
  let top = max(ay1, oy1);
  let bottom = min(ay2, oy2);

  if (left >= right || top >= bottom) return false;

  if (o.type === "alien" || o.type === "spike" || o.type === "borderSpike") {
    return true;
  }

  if (o.type === "cloud") {
    for (let lobe of o.lobes) {
      let cx = o.x + lobe.cx;
      let cy = o.y + lobe.cy;
      let closestX = constrain(cx, ax1, ax2);
      let closestY = constrain(cy, ay1, ay2);
      let dx = cx - closestX;
      let dy = cy - closestY;

      if (dx * dx + dy * dy <= lobe.r * lobe.r) {
        return true;
      }
    }
    return false;
  }

  // Narrow phase: sample only the overlap region and require opaque obstacle pixels.
  let sampleStep = 2;
  let startX = floor(left);
  let endX = ceil(right);
  let startY = floor(top);
  let endY = ceil(bottom);

  for (let y = startY; y <= endY; y += sampleStep) {
    for (let x = startX; x <= endX; x += sampleStep) {
      if (obstaclePixelIsOpaqueAtWorld(o, x, y)) {
        return true;
      }
    }
  }

  return false;
}

function isShieldActive() {
  return (
    currentMission >= 2 && keyIsDown(68) && activeEffect !== "shieldFailure"
  );
}

function spawnAlienProjectile(alien) {
  if (!alien) return;

  const sx = alien.x + alien.w * 0.2;
  const sy = alien.y + alien.h * 0.35;
  const tx = astronautX + 25;
  const ty = astronautY + 40;
  let dx = tx - sx;
  let dy = ty - sy;
  let mag = sqrt(dx * dx + dy * dy);
  if (mag === 0) mag = 1;

  alienProjectiles.push({
    x: sx,
    y: sy,
    vx: (dx / mag) * ALIEN_ROCK_SPEED,
    vy: (dy / mag) * ALIEN_ROCK_SPEED,
    r: ALIEN_ROCK_RADIUS,
    deflected: false,
    angle: 0,
  });
}

function spawnBorderCrystalShard(borderSpike) {
  if (!borderSpike || borderSpike.type !== "borderSpike") return;

  const sx = random(borderSpike.x + 8, borderSpike.x + borderSpike.w - 8);
  const sy = borderSpike.y + borderSpike.h * 0.55;

  alienProjectiles.push({
    x: sx,
    y: sy,
    vx: random(-0.8, 0.6),
    vy: random(3.6, 5.2),
    r: CRYSTAL_SHARD_RADIUS,
    deflected: false,
    kind: "crystalShard",
  });
}

function drawAlienProjectiles() {
  const astronautCenterX = astronautX + 25;
  const astronautCenterY = astronautY + 40;

  for (let i = alienProjectiles.length - 1; i >= 0; i--) {
    let p = alienProjectiles[i];

    push();
    imageMode(CENTER);

    translate(p.x, p.y);

    if (p.angle === undefined) {
        p.angle = 0;
    }
    p.angle += 0.15;
    rotate(p.angle);

    image(imgCrystalRock, 0, 0, 35, 35);

    pop();

    if (!gameplayFrozen) {
      p.x += p.vx;
      p.y += p.vy;

      if (!p.deflected && isShieldActive()) {
        const dx = p.x - astronautCenterX;
        const dy = p.y - astronautCenterY;
        const shieldHitDist = SHIELD_RADIUS + p.r;
        if (dx * dx + dy * dy <= shieldHitDist * shieldHitDist) {
          p.deflected = true;
          p.vx = abs(p.vx) + 0.8;
          p.vy *= -0.35;
        }
      }

      if (!p.deflected) {
        const closestX = constrain(p.x, astronautX, astronautX + 50);
        const closestY = constrain(p.y, astronautY, astronautY + 80);
        const hitDx = p.x - closestX;
        const hitDy = p.y - closestY;
        if (hitDx * hitDx + hitDy * hitDy <= p.r * p.r) {
          airSupply -= AIR_SUPPLY_STEP;
          sfxHit();
          blinkFramesLeft = BLINK_TOGGLES * BLINK_TOGGLE_EVERY;
          hitCooldownFrames = 20;
          alienProjectiles.splice(i, 1);
          continue;
        }
      }

      if (p.x < -50 || p.x > width + 50 || p.y < -50 || p.y > height + 50) {
        alienProjectiles.splice(i, 1);
      }
    }
  }
}

function spawnAirBubble() {
  airBubbles.push({
    x: width + 30,
    y: random(70, 430),
    r: AIR_BUBBLE_RADIUS,
  });
}

function drawAirBubbles() {
  for (let i = airBubbles.length - 1; i >= 0; i--) {
    const b = airBubbles[i];

    noStroke();
    fill(120, 220, 255, 80);
    circle(b.x, b.y, b.r * 2.4);
    fill(170, 240, 255, 220);
    circle(b.x, b.y, b.r * 2);
    fill(255, 255, 255, 180);
    circle(b.x - b.r * 0.28, b.y - b.r * 0.28, b.r * 0.5);

    if (!gameplayFrozen) {
      b.x -= gameSpeed * AIR_BUBBLE_SPEED_MULT;

      const closestX = constrain(b.x, astronautX, astronautX + 50);
      const closestY = constrain(b.y, astronautY, astronautY + 80);
      const dx = b.x - closestX;
      const dy = b.y - closestY;
      if (dx * dx + dy * dy <= b.r * b.r) {
        airSupply = min(100, airSupply + AIR_SUPPLY_STEP);
        sfxBubblePickup();
        airBubbles.splice(i, 1);
        continue;
      }

      if (b.x < -40) {
        airBubbles.splice(i, 1);
      }
    }
  }
}

// =====================
// OBSTACLE SPAWNING
// =====================
function spawnObstacle(xOffset = 0) {
  let yPos = random(OBS_HEIGHTS);
  let bounds = [
    { w: 96, h: 122 },
    { w: 112, h: 138 },
    { w: 76, h: 176 },
  ];
  let s = random(bounds);
  let img = random(rockImages);
  let aspect = 1;

  if (img && img.width > 0 && img.height > 0) {
    aspect = img.width / img.height;
  }

  // Fit inside the selected bounds while keeping the image's native proportions.
  const obstacleSizeScale = 1.25;
  let w = s.w * obstacleSizeScale;
  let h = s.h * obstacleSizeScale;
  if (w / h > aspect) {
    w = h * aspect;
  } else {
    h = w / aspect;
  }

  if (currentMission === 2) {
    if (random() < 0.35) {
      obstacles.push({
        x: width + 20 + xOffset,
        y: ALIEN_Y,
        w: ALIEN_W,
        h: ALIEN_H,
        type: "alien",
        hasThrown: false,
        nextThrowAt:
          frameCount +
          floor(random(ALIEN_THROW_MIN_FRAMES, ALIEN_THROW_MAX_FRAMES)),
        hasHitAstronaut: false,
      });
      return;
    }
    let cloudY = random(70, 400);

    obstacles.push({
      x: width + 20 + xOffset,
      y: cloudY,
      w: 200,
      h: 130,
      img: random([imgCloud1, imgCloud2]),
      type: "cloud",
      lobes: [
        { cx: w * 0.24, cy: h * 0.48, r: h * 0.24 },
        { cx: w * 0.43, cy: h * 0.34, r: h * 0.28 },
        { cx: w * 0.63, cy: h * 0.32, r: h * 0.26 },
        { cx: w * 0.81, cy: h * 0.46, r: h * 0.22 },
      ],
      hasHitAstronaut: false,
    });
    return;
  }

  if (currentMission === 3) {
    if (random() < 0.58) {
      const edge = random() < 0.5 ? "top" : "bottom";
      const clusterCount = floor(random(3, 7));
      const borderGapMin = 14;
      const groundTopY = 500;
      let clusterX = width + 20 + xOffset;

      for (let i = 0; i < clusterCount; i++) {
        const borderW = random(52, 108);
        const borderH = random(26, 86);
        let spawnX = clusterX;

        // Keep border crystals from overlapping each other.
        for (let existing of obstacles) {
          if (existing.type !== "borderSpike" || existing.edge !== edge)
            continue;

          const overlapsX =
            spawnX < existing.x + existing.w + borderGapMin &&
            spawnX + borderW + borderGapMin > existing.x;
          if (overlapsX) {
            spawnX = existing.x + existing.w + borderGapMin;
          }
        }

        obstacles.push({
          x: spawnX,
          y: edge === "top" ? 0 : groundTopY - borderH,
          w: borderW,
          h: borderH,
          type: "borderSpike",
          edge,
          hasHitAstronaut: false,
        });

        clusterX = spawnX + borderW + random(12, 34);
      }
      return;
    }

    const spikeBaseX = width + 20 + xOffset;
    const spikeClusterCount = random() < 0.72 ? 2 : 3;

    let spikeX = spikeBaseX;
    for (let i = 0; i < spikeClusterCount; i++) {
      const spikeW = random(30, 48);
      const spikeH = random(36, 64);
      const middleThirdTop = height / 3;
      const middleThirdBottom = (height * 2) / 3;

      obstacles.push({
        x: spikeX,
        y: random(middleThirdTop, middleThirdBottom - spikeH),
        w: spikeW,
        h: spikeH,
        type: "spike",
        hasHitAstronaut: false,
      });

      spikeX += random(52, 88);
    }
    return;
  }

  obstacles.push({
    x: width + 20 + xOffset,
    y: yPos,
    w,
    h,
    img: img,
    hasHitAstronaut: false,
  });
}

function removeRightmostObstacles(count) {
  for (let removed = 0; removed < count && obstacles.length > 0; removed++) {
    let rightmostIndex = 0;
    for (let i = 1; i < obstacles.length; i++) {
      if (obstacles[i].x > obstacles[rightmostIndex].x) {
        rightmostIndex = i;
      }
    }
    obstacles.splice(rightmostIndex, 1);
  }
}

function clearMissionObjects() {
  obstacles = [];
  alienProjectiles = [];
  airBubbles = [];
  airPulses = [];
  stardustParticles = [];
}

// =====================
// MAIN LOOP
// =====================
function draw() {
  if (gameState === "start") {
    drawStartScreen();
    if (cheatPanelVisible) drawCheatPanel();
    return;
  }

  if (gameState === "paused") {
    drawPausedScreen();
    if (cheatPanelVisible) drawCheatPanel();
    return;
  }

  if (gameState === "win") {
    drawWinScreen();
    if (cheatPanelVisible) drawCheatPanel();
    return;
  }

  if (gameState === "lose") {
    drawLoseScreen();
    if (cheatPanelVisible) drawCheatPanel();
    return;
  }

  imageMode(CORNER);
  imageMode(CENTER);

  drawMars();
  drawStardust();
  updateAstronaut();
  drawAirPulses();
  drawObstacles();
  drawAlienProjectiles();
  drawAirBubbles();
  drawEffectHUD();

  if (activeEffect && millis() - activeEffectStartMs > ACTIVE_EFFECT_DURATION_MS) {
  activeEffect = null;
  statusText = "STABLE";
  spinAngle = 0;
}

  // Keep the suit leak visual active even while gameplay is frozen.
  if (millis() - lastAirDrain > 1000) {
    if (!gameplayFrozen) {
      airSupply--;
    }
    spawnAirPulse();
    lastAirDrain = millis();
  }

  if (!gameplayFrozen) {
    // Drain distance using real elapsed time for smooth, frame-rate independent motion.
    distance -= DISTANCE_DRAIN_PER_SECOND * (deltaTime / 1000);
    distance = max(0, distance);

    const baseVisible = baseRevealX !== null && baseRevealX <= width / 2 + 180;

    // Once the base starts appearing on screen, clear hazards and pickups.
    if (baseVisible) {
      alienProjectiles = [];
      stardustParticles = [];
      airBubbles = [];
    }

    if (!removedFinalTwoObstacles && baseVisible) {
      removeRightmostObstacles(2);
      removedFinalTwoObstacles = true;
    }

    if (
      currentMission >= 2 &&
      distance > NO_CLOUD_OR_STARDUST_DISTANCE &&
      level2AirBubblesSpawned < LEVEL2_TOTAL_AIR_BUBBLES
    ) {
      const triggerDistance =
        LEVEL2_AIR_BUBBLE_TRIGGERS[level2AirBubblesSpawned];
      if (distance <= triggerDistance) {
        spawnAirBubble();
        level2AirBubblesSpawned++;
      }
    }

    // Add one extra obstacle to each spawn wave every 400m traveled.
    let distanceTravelled = startingDistance - distance;
    if (distanceTravelled >= nextObstacleIncreaseAt) {
      obstaclesPerWave++;
      nextObstacleIncreaseAt += 400;
    }

    // Spawn obstacles on a timer
    obstacleTimer++;
    if (
      obstacleTimer >= obstacleInterval &&
      distance > NO_CLOUD_OR_STARDUST_DISTANCE &&
      !baseVisible &&
      distance > BASE_REVEAL_DISTANCE &&
      distance > SPAWN_CUTOFF_DISTANCE
    ) {
      for (let i = 0; i < obstaclesPerWave; i++) {
        spawnObstacle(i * 120);
      }
      obstacleTimer = 0;
      // Slightly randomise next interval so it doesn't feel robotic
      obstacleInterval = floor(random(90, 160));
    }

    stardustTimer++;
    if (
      stardustTimer >= stardustInterval &&
      distance > NO_CLOUD_OR_STARDUST_DISTANCE
    ) {
      spawnStardust();
      stardustTimer = 0;
      // Vary the interval so it feels organic while spawning more frequently.
      stardustInterval =
        currentMission === 3 ? floor(random(95, 160)) : floor(random(120, 190));
    }
  }

  let targetProgressPct = constrain(1 - distance / startingDistance, 0, 1);
  distanceBarDisplay = lerp(distanceBarDisplay, targetProgressPct, 0.08);

  drawUI();

  if (level2IntroActive && currentMission === 3 && gameState === "playing") {
    const level3IntroMessage =
      level2IntroStep === 1
        ? LEVEL3_WELCOME_MESSAGE
        : level2IntroStep === 2
          ? LEVEL3_CRYSTAL_MESSAGE
          : level2IntroStep === 3
            ? LEVEL3_BACKUP_THRUSTER_MESSAGE
            : level2IntroStep === 4
              ? LEVEL3_BACKUP_CHECK_MESSAGE
              : level2IntroStep === 5
                ? LEVEL3_TRACKPAD_MESSAGE
                : level2IntroStep === 6
                  ? LEVEL3_DEBRIS_SHIELD_MESSAGE
                  : LEVEL3_GOOD_LUCK_MESSAGE;
    const elapsedMs = millis() - level2IntroMessageStartMs;
    let charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);
    charsVisible = constrain(charsVisible, 0, level3IntroMessage.length);

    fill(230);
    textAlign(CENTER, CENTER);
    textSize(22);
    text(level3IntroMessage.substring(0, charsVisible), width / 2, height / 2);

    if (
      charsVisible >= level3IntroMessage.length &&
      (level2IntroStep !== 5 ||
        (level3TrackpadCheckReady() && level3TrackpadReleased))
    ) {
      textSize(20);
      const level3CopyButtonLabel =
        level2IntroStep === 1
          ? "Copy!"
          : level2IntroStep === 4
            ? "Clear!"
            : level2IntroStep === 5
              ? "Check!"
              : level2IntroStep === 7
                ? "Start mission"
                : "Copy";
      const level3CopyButtonW = textWidth(level3CopyButtonLabel) + 40;
      const level3CopyButtonH = 42;
      const level3CopyButtonX = width / 2 - level3CopyButtonW / 2;
      const level3CopyButtonY = height / 2 + 28;

      if (level2IntroStep === 7) {
        fill(60, 180, 100);
      } else {
        fill(80, 140, 230);
      }
      noStroke();
      rect(
        level3CopyButtonX,
        level3CopyButtonY,
        level3CopyButtonW,
        level3CopyButtonH,
        10,
      );

      if (
        mouseX > level3CopyButtonX &&
        mouseX < level3CopyButtonX + level3CopyButtonW &&
        mouseY > level3CopyButtonY &&
        mouseY < level3CopyButtonY + level3CopyButtonH
      ) {
        fill(255, 255, 255, 35);
        rect(
          level3CopyButtonX,
          level3CopyButtonY,
          level3CopyButtonW,
          level3CopyButtonH,
          10,
        );
      }

      fill(255);
      textAlign(CENTER, CENTER);
      text(
        level3CopyButtonLabel,
        level3CopyButtonX + level3CopyButtonW / 2,
        level3CopyButtonY + level3CopyButtonH / 2,
      );
    }
  }

  if (level2IntroActive && currentMission === 2 && gameState === "playing") {
    const level2IntroMessage =
      level2IntroStep === 1
        ? LEVEL2_WELCOME_MESSAGE
        : level2IntroStep === 2
          ? LEVEL2_LIFE_MESSAGE
          : level2IntroStep === 3
            ? LEVEL2_SHIELD_MESSAGE
            : level2IntroStep === 4
              ? LEVEL2_SHIELD_ACTIVATE_MESSAGE
              : level2IntroStep === 5
                ? LEVEL2_SHIELD_COMPLETE_MESSAGE
                : level2IntroStep === 6
                  ? LEVEL2_AIR_POCKET_MESSAGE
                  : LEVEL2_MISSION_START_MESSAGE;
    const elapsedMs = millis() - level2IntroMessageStartMs;
    let charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);
    charsVisible = constrain(charsVisible, 0, level2IntroMessage.length);

    fill(230);
    textAlign(CENTER, CENTER);
    textSize(22);
    text(level2IntroMessage.substring(0, charsVisible), width / 2, height / 2);

    if (level2IntroStep === 4 && keyIsDown(68)) {
      level2ShieldKeyPressed = true;
    }

    if (charsVisible >= level2IntroMessage.length) {
      if (level2IntroStep === 4 && !level2ShieldKeyPressed) {
        return;
      }

      textSize(20);
      const level2CheckButtonLabel =
        level2IntroStep === 1
          ? "Copy!"
          : level2IntroStep === 2
            ? "Copy"
            : level2IntroStep === 3
              ? "Clear!"
              : level2IntroStep === 4
                ? "Check!"
                : level2IntroStep === 5
                  ? "Copy"
                  : level2IntroStep === 6
                    ? "Copy"
                    : "Start mission";
      const level2CheckButtonW = textWidth(level2CheckButtonLabel) + 40;
      const level2CheckButtonH = 42;
      const level2CheckButtonX = width / 2 - level2CheckButtonW / 2;
      const level2CheckButtonY = height / 2 + 28;

      if (level2IntroStep === 7) {
        fill(60, 180, 100);
      } else {
        fill(80, 140, 230);
      }
      noStroke();
      rect(
        level2CheckButtonX,
        level2CheckButtonY,
        level2CheckButtonW,
        level2CheckButtonH,
        10,
      );

      if (
        mouseX > level2CheckButtonX &&
        mouseX < level2CheckButtonX + level2CheckButtonW &&
        mouseY > level2CheckButtonY &&
        mouseY < level2CheckButtonY + level2CheckButtonH
      ) {
        fill(255, 255, 255, 35);
        rect(
          level2CheckButtonX,
          level2CheckButtonY,
          level2CheckButtonW,
          level2CheckButtonH,
          10,
        );
      }

      fill(255);
      textAlign(CENTER, CENTER);
      text(
        level2CheckButtonLabel,
        level2CheckButtonX + level2CheckButtonW / 2,
        level2CheckButtonY + level2CheckButtonH / 2,
      );
    }
  }

  const touchdownFrozen =
    gameState === "playing" &&
    gameplayFrozen &&
    distance <= 0 &&
    baseRevealStarted &&
    baseRevealX !== null;

  if (touchdownFrozen) {
    if (justInTimeMessageStartMs === 0) {
      justInTimeMessageStartMs = millis();
    }

    const touchdownMessage = JUST_IN_TIME_MESSAGE;

    const elapsedMs = millis() - justInTimeMessageStartMs;
    let charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);
    charsVisible = constrain(charsVisible, 0, touchdownMessage.length);

    fill(230);
    textAlign(CENTER, CENTER);
    textSize(24);
    text(touchdownMessage.substring(0, charsVisible), width / 2, height / 2);

    if (
      !touchdownWinFadeActive &&
      millis() - justInTimeMessageStartMs >= TOUCHDOWN_WIN_DELAY_MS
    ) {
      touchdownWinFadeActive = true;
      touchdownWinFadeStartMs = millis();
    }

    if (touchdownWinFadeActive) {
      const fadePct = constrain(
        (millis() - touchdownWinFadeStartMs) / TOUCHDOWN_WIN_FADE_MS,
        0,
        1,
      );
      noStroke();
      fill(0, 0, 0, 255 * fadePct);
      rect(0, 0, width, height);

      if (fadePct >= 1) {
        if (currentMission === 3) {
          startLevel3BaseEntryAnimation();
          justInTimeMessageStartMs = 0;
          touchdownWinFadeActive = false;
          touchdownWinFadeStartMs = 0;
        } else {
          gameState = "win";
          gameplayFrozen = false;
          justInTimeMessageStartMs = 0;
          touchdownWinFadeActive = false;
          touchdownWinFadeStartMs = 0;
        }
        return;
      }
    }
  } else {
    justInTimeMessageStartMs = 0;
    touchdownWinFadeActive = false;
    touchdownWinFadeStartMs = 0;
  }

  if (millis() < lowAirWarningTextUntilMs) {
    const warningMessage = "Warning! Air level low!";
    const elapsedMs = millis() - lowAirWarningTextStartMs;
    let charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);
    charsVisible = constrain(charsVisible, 0, warningMessage.length);

    fill(230);
    textAlign(CENTER, CENTER);
    textSize(24);
    text(warningMessage.substring(0, charsVisible), width / 2, height / 2);
  }

  if (level3ThrusterSwitchStartMs > 0) {
    const elapsedMs = millis() - level3ThrusterSwitchStartMs;
    const typeDurationMs =
      LEVEL3_THRUSTER_SWITCH_MESSAGE.length * TUTORIAL_TYPE_MS_PER_CHAR;
    const totalDisplayMs = typeDurationMs + 1000;

    if (elapsedMs <= totalDisplayMs) {
      let charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);
      charsVisible = constrain(
        charsVisible,
        0,
        LEVEL3_THRUSTER_SWITCH_MESSAGE.length,
      );

      fill(230);
      textAlign(CENTER, CENTER);
      textSize(22);
      text(
        LEVEL3_THRUSTER_SWITCH_MESSAGE.substring(0, charsVisible),
        width / 2,
        height / 2,
      );
    } else {
      level3ThrusterSwitchStartMs = 0;
    }
  }

  if (gameplayFrozen && airSupplyPromptActive) {
    const elapsedMs = millis() - airSupplyPromptStartMs;
    let charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);
    charsVisible = constrain(charsVisible, 0, AIR_SUPPLY_PROMPT_MESSAGE.length);

    fill(230);
    textAlign(CENTER, CENTER);
    textSize(20);
    text(
      AIR_SUPPLY_PROMPT_MESSAGE.substring(0, charsVisible),
      width / 2,
      height / 2,
    );

    if (charsVisible >= AIR_SUPPLY_PROMPT_MESSAGE.length) {
      textSize(20);
      const airPromptButtonLabel = "Check!";
      const airPromptButtonW = textWidth(airPromptButtonLabel) + 40;
      const airPromptButtonH = 42;
      const airPromptButtonX = 15;
      const airPromptButtonY = 15 + 24 + 14;

      fill(80, 140, 230);
      noStroke();
      rect(
        airPromptButtonX,
        airPromptButtonY,
        airPromptButtonW,
        airPromptButtonH,
        10,
      );

      if (
        mouseX > airPromptButtonX &&
        mouseX < airPromptButtonX + airPromptButtonW &&
        mouseY > airPromptButtonY &&
        mouseY < airPromptButtonY + airPromptButtonH
      ) {
        fill(255, 255, 255, 35);
        rect(
          airPromptButtonX,
          airPromptButtonY,
          airPromptButtonW,
          airPromptButtonH,
          10,
        );
      }

      fill(255);
      textAlign(CENTER, CENTER);
      text(
        airPromptButtonLabel,
        airPromptButtonX + airPromptButtonW / 2,
        airPromptButtonY + airPromptButtonH / 2,
      );
    }
  }

  if (gameplayFrozen && navigationPromptActive) {
    const elapsedMs = millis() - navigationPromptStartMs;
    let charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);
    charsVisible = constrain(charsVisible, 0, NAVIGATION_PROMPT_MESSAGE.length);

    fill(230);
    textAlign(CENTER, CENTER);
    textSize(20);
    text(
      NAVIGATION_PROMPT_MESSAGE.substring(0, charsVisible),
      width / 2,
      height / 2,
    );

    if (charsVisible >= NAVIGATION_PROMPT_MESSAGE.length) {
      textSize(20);
      const navPromptButtonLabel = "Check!";
      const navPromptButtonW = textWidth(navPromptButtonLabel) + 40;
      const navPromptButtonH = 42;
      const navPromptButtonX = width / 2 - navPromptButtonW / 2;
      const navPromptButtonY = height - 40 - navPromptButtonH - 10;

      fill(80, 140, 230);
      noStroke();
      rect(
        navPromptButtonX,
        navPromptButtonY,
        navPromptButtonW,
        navPromptButtonH,
        10,
      );

      if (
        mouseX > navPromptButtonX &&
        mouseX < navPromptButtonX + navPromptButtonW &&
        mouseY > navPromptButtonY &&
        mouseY < navPromptButtonY + navPromptButtonH
      ) {
        fill(255, 255, 255, 35);
        rect(
          navPromptButtonX,
          navPromptButtonY,
          navPromptButtonW,
          navPromptButtonH,
          10,
        );
      }

      fill(255);
      textAlign(CENTER, CENTER);
      text(
        navPromptButtonLabel,
        navPromptButtonX + navPromptButtonW / 2,
        navPromptButtonY + navPromptButtonH / 2,
      );
    }
  }

  if (gameplayFrozen && statusPromptActive) {
    const elapsedMs = millis() - statusPromptStartMs;
    let charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);
    charsVisible = constrain(charsVisible, 0, STATUS_PROMPT_MESSAGE.length);

    fill(230);
    textAlign(CENTER, CENTER);
    textSize(20);
    text(
      STATUS_PROMPT_MESSAGE.substring(0, charsVisible),
      width / 2,
      height / 2,
    );

    if (charsVisible >= STATUS_PROMPT_MESSAGE.length) {
      textSize(20);
      const statusPromptButtonLabel = "Check!";
      const statusPromptButtonW = textWidth(statusPromptButtonLabel) + 40;
      const statusPromptButtonH = 42;
      const statusPromptButtonX =
        width - 15 - 280 + (280 - statusPromptButtonW) / 2;
      const statusPromptButtonY = 15 + 24 + 14;

      fill(80, 140, 230);
      noStroke();
      rect(
        statusPromptButtonX,
        statusPromptButtonY,
        statusPromptButtonW,
        statusPromptButtonH,
        10,
      );

      if (
        mouseX > statusPromptButtonX &&
        mouseX < statusPromptButtonX + statusPromptButtonW &&
        mouseY > statusPromptButtonY &&
        mouseY < statusPromptButtonY + statusPromptButtonH
      ) {
        fill(255, 255, 255, 35);
        rect(
          statusPromptButtonX,
          statusPromptButtonY,
          statusPromptButtonW,
          statusPromptButtonH,
          10,
        );
      }

      fill(255);
      textAlign(CENTER, CENTER);
      text(
        statusPromptButtonLabel,
        statusPromptButtonX + statusPromptButtonW / 2,
        statusPromptButtonY + statusPromptButtonH / 2,
      );
    }
  }

  if (gameplayFrozen && checklistCompletePromptActive) {
    const elapsedMs = millis() - checklistCompletePromptStartMs;
    let charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);
    charsVisible = constrain(
      charsVisible,
      0,
      CHECKLIST_COMPLETE_MESSAGE.length,
    );

    fill(230);
    textAlign(CENTER, CENTER);
    textSize(20);
    text(
      CHECKLIST_COMPLETE_MESSAGE.substring(0, charsVisible),
      width / 2,
      height / 2,
    );

    if (charsVisible >= CHECKLIST_COMPLETE_MESSAGE.length) {
      textSize(20);
      const checklistButtonLabel = "Clear!";
      const checklistButtonW = textWidth(checklistButtonLabel) + 40;
      const checklistButtonH = 42;
      const checklistButtonX = width / 2 - checklistButtonW / 2;
      const checklistButtonY = height / 2 + 28;

      fill(80, 140, 230);
      noStroke();
      rect(
        checklistButtonX,
        checklistButtonY,
        checklistButtonW,
        checklistButtonH,
        10,
      );

      if (
        mouseX > checklistButtonX &&
        mouseX < checklistButtonX + checklistButtonW &&
        mouseY > checklistButtonY &&
        mouseY < checklistButtonY + checklistButtonH
      ) {
        fill(255, 255, 255, 35);
        rect(
          checklistButtonX,
          checklistButtonY,
          checklistButtonW,
          checklistButtonH,
          10,
        );
      }

      fill(255);
      textAlign(CENTER, CENTER);
      text(
        checklistButtonLabel,
        checklistButtonX + checklistButtonW / 2,
        checklistButtonY + checklistButtonH / 2,
      );
    }
  }

  if (gameplayFrozen && thrusterControlPromptActive) {
    const elapsedMs = millis() - thrusterControlPromptStartMs;
    let charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);
    charsVisible = constrain(charsVisible, 0, THRUSTER_CONTROL_MESSAGE.length);

    fill(230);
    textAlign(CENTER, CENTER);
    textSize(20);
    text(
      THRUSTER_CONTROL_MESSAGE.substring(0, charsVisible),
      width / 2,
      height / 2,
    );

    if (
      charsVisible >= THRUSTER_CONTROL_MESSAGE.length &&
      thrusterUpPressed &&
      thrusterDownPressed
    ) {
      textSize(20);
      const thrusterCheckButtonLabel = "Check!";
      const thrusterCheckButtonW = textWidth(thrusterCheckButtonLabel) + 40;
      const thrusterCheckButtonH = 42;
      const thrusterCheckButtonX = width / 2 - thrusterCheckButtonW / 2;
      const thrusterCheckButtonY = height / 2 + 28;

      fill(80, 140, 230);
      noStroke();
      rect(
        thrusterCheckButtonX,
        thrusterCheckButtonY,
        thrusterCheckButtonW,
        thrusterCheckButtonH,
        10,
      );

      if (
        mouseX > thrusterCheckButtonX &&
        mouseX < thrusterCheckButtonX + thrusterCheckButtonW &&
        mouseY > thrusterCheckButtonY &&
        mouseY < thrusterCheckButtonY + thrusterCheckButtonH
      ) {
        fill(255, 255, 255, 35);
        rect(
          thrusterCheckButtonX,
          thrusterCheckButtonY,
          thrusterCheckButtonW,
          thrusterCheckButtonH,
          10,
        );
      }

      fill(255);
      textAlign(CENTER, CENTER);
      text(
        thrusterCheckButtonLabel,
        thrusterCheckButtonX + thrusterCheckButtonW / 2,
        thrusterCheckButtonY + thrusterCheckButtonH / 2,
      );
    }
  }

  if (gameplayFrozen && thrusterCompletePromptActive) {
    const elapsedMs = millis() - thrusterCompletePromptStartMs;
    let charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);
    charsVisible = constrain(charsVisible, 0, THRUSTER_COMPLETE_MESSAGE.length);

    fill(230);
    textAlign(CENTER, CENTER);
    textSize(20);
    text(
      THRUSTER_COMPLETE_MESSAGE.substring(0, charsVisible),
      width / 2,
      height / 2,
    );

    if (charsVisible >= THRUSTER_COMPLETE_MESSAGE.length) {
      textSize(20);
      const finalCopyButtonLabel = "Copy";
      const finalCopyButtonW = textWidth(finalCopyButtonLabel) + 40;
      const finalCopyButtonH = 42;
      const finalCopyButtonX = width / 2 - finalCopyButtonW / 2;
      const finalCopyButtonY = height / 2 + 28;

      fill(80, 140, 230);
      noStroke();
      rect(
        finalCopyButtonX,
        finalCopyButtonY,
        finalCopyButtonW,
        finalCopyButtonH,
        10,
      );

      if (
        mouseX > finalCopyButtonX &&
        mouseX < finalCopyButtonX + finalCopyButtonW &&
        mouseY > finalCopyButtonY &&
        mouseY < finalCopyButtonY + finalCopyButtonH
      ) {
        fill(255, 255, 255, 35);
        rect(
          finalCopyButtonX,
          finalCopyButtonY,
          finalCopyButtonW,
          finalCopyButtonH,
          10,
        );
      }

      fill(255);
      textAlign(CENTER, CENTER);
      text(
        finalCopyButtonLabel,
        finalCopyButtonX + finalCopyButtonW / 2,
        finalCopyButtonY + finalCopyButtonH / 2,
      );
    }
  }

  if (gameplayFrozen && collisionReminderPromptActive) {
    const elapsedMs = millis() - collisionReminderPromptStartMs;
    let charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);
    charsVisible = constrain(
      charsVisible,
      0,
      COLLISION_REMINDER_MESSAGE.length,
    );

    fill(230);
    textAlign(CENTER, CENTER);
    textSize(20);
    text(
      COLLISION_REMINDER_MESSAGE.substring(0, charsVisible),
      width / 2,
      height / 2,
    );

    if (charsVisible >= COLLISION_REMINDER_MESSAGE.length) {
      textSize(20);
      const collisionCopyButtonLabel = "Copy";
      const collisionCopyButtonW = textWidth(collisionCopyButtonLabel) + 40;
      const collisionCopyButtonH = 42;
      const collisionCopyButtonX = width / 2 - collisionCopyButtonW / 2;
      const collisionCopyButtonY = height / 2 + 28;

      fill(80, 140, 230);
      noStroke();
      rect(
        collisionCopyButtonX,
        collisionCopyButtonY,
        collisionCopyButtonW,
        collisionCopyButtonH,
        10,
      );

      if (
        mouseX > collisionCopyButtonX &&
        mouseX < collisionCopyButtonX + collisionCopyButtonW &&
        mouseY > collisionCopyButtonY &&
        mouseY < collisionCopyButtonY + collisionCopyButtonH
      ) {
        fill(255, 255, 255, 35);
        rect(
          collisionCopyButtonX,
          collisionCopyButtonY,
          collisionCopyButtonW,
          collisionCopyButtonH,
          10,
        );
      }

      fill(255);
      textAlign(CENTER, CENTER);
      text(
        collisionCopyButtonLabel,
        collisionCopyButtonX + collisionCopyButtonW / 2,
        collisionCopyButtonY + collisionCopyButtonH / 2,
      );
    }
  }

  if (gameplayFrozen && stardustWarningPromptActive) {
    const elapsedMs = millis() - stardustWarningPromptStartMs;
    let charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);
    charsVisible = constrain(charsVisible, 0, STARDUST_WARNING_MESSAGE.length);

    fill(230);
    textAlign(CENTER, CENTER);
    textSize(20);
    text(
      STARDUST_WARNING_MESSAGE.substring(0, charsVisible),
      width / 2,
      height / 2,
    );

    if (charsVisible >= STARDUST_WARNING_MESSAGE.length) {
      textSize(20);
      const stardustCopyButtonLabel = "Copy";
      const stardustCopyButtonW = textWidth(stardustCopyButtonLabel) + 40;
      const stardustCopyButtonH = 42;
      const stardustCopyButtonX = width / 2 - stardustCopyButtonW / 2;
      const stardustCopyButtonY = height / 2 + 28;

      fill(80, 140, 230);
      noStroke();
      rect(
        stardustCopyButtonX,
        stardustCopyButtonY,
        stardustCopyButtonW,
        stardustCopyButtonH,
        10,
      );

      if (
        mouseX > stardustCopyButtonX &&
        mouseX < stardustCopyButtonX + stardustCopyButtonW &&
        mouseY > stardustCopyButtonY &&
        mouseY < stardustCopyButtonY + stardustCopyButtonH
      ) {
        fill(255, 255, 255, 35);
        rect(
          stardustCopyButtonX,
          stardustCopyButtonY,
          stardustCopyButtonW,
          stardustCopyButtonH,
          10,
        );
      }

      fill(255);
      textAlign(CENTER, CENTER);
      text(
        stardustCopyButtonLabel,
        stardustCopyButtonX + stardustCopyButtonW / 2,
        stardustCopyButtonY + stardustCopyButtonH / 2,
      );
    }
  }

  if (gameplayFrozen && oxygenWarningPromptActive) {
    const elapsedMs = millis() - oxygenWarningPromptStartMs;
    let charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);
    charsVisible = constrain(charsVisible, 0, OXYGEN_WARNING_MESSAGE.length);

    fill(230);
    textAlign(CENTER, CENTER);
    textSize(20);
    text(
      OXYGEN_WARNING_MESSAGE.substring(0, charsVisible),
      width / 2,
      height / 2,
    );

    if (charsVisible >= OXYGEN_WARNING_MESSAGE.length) {
      textSize(20);
      const oxygenCopyButtonLabel = "Copy";
      const oxygenCopyButtonW = textWidth(oxygenCopyButtonLabel) + 40;
      const oxygenCopyButtonH = 42;
      const oxygenCopyButtonX = width / 2 - oxygenCopyButtonW / 2;
      const oxygenCopyButtonY = height / 2 + 28;

      fill(80, 140, 230);
      noStroke();
      rect(
        oxygenCopyButtonX,
        oxygenCopyButtonY,
        oxygenCopyButtonW,
        oxygenCopyButtonH,
        10,
      );

      if (
        mouseX > oxygenCopyButtonX &&
        mouseX < oxygenCopyButtonX + oxygenCopyButtonW &&
        mouseY > oxygenCopyButtonY &&
        mouseY < oxygenCopyButtonY + oxygenCopyButtonH
      ) {
        fill(255, 255, 255, 35);
        rect(
          oxygenCopyButtonX,
          oxygenCopyButtonY,
          oxygenCopyButtonW,
          oxygenCopyButtonH,
          10,
        );
      }

      fill(255);
      textAlign(CENTER, CENTER);
      text(
        oxygenCopyButtonLabel,
        oxygenCopyButtonX + oxygenCopyButtonW / 2,
        oxygenCopyButtonY + oxygenCopyButtonH / 2,
      );
    }
  }

  if (gameplayFrozen && finalSignoffPromptActive) {
    const elapsedMs = millis() - finalSignoffPromptStartMs;
    let charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);
    charsVisible = constrain(charsVisible, 0, FINAL_SIGNOFF_MESSAGE.length);

    fill(230);
    textAlign(CENTER, CENTER);
    textSize(20);
    text(
      FINAL_SIGNOFF_MESSAGE.substring(0, charsVisible),
      width / 2,
      height / 2,
    );

    if (charsVisible >= FINAL_SIGNOFF_MESSAGE.length) {
      textSize(20);
      const startMissionButtonLabel = "Start Mission";
      const startMissionButtonW = textWidth(startMissionButtonLabel) + 40;
      const startMissionButtonH = 42;
      const startMissionButtonX = width / 2 - startMissionButtonW / 2;
      const startMissionButtonY = height / 2 + 28;

      fill(60, 180, 100);
      noStroke();
      rect(
        startMissionButtonX,
        startMissionButtonY,
        startMissionButtonW,
        startMissionButtonH,
        10,
      );

      if (
        mouseX > startMissionButtonX &&
        mouseX < startMissionButtonX + startMissionButtonW &&
        mouseY > startMissionButtonY &&
        mouseY < startMissionButtonY + startMissionButtonH
      ) {
        fill(255, 255, 255, 35);
        rect(
          startMissionButtonX,
          startMissionButtonY,
          startMissionButtonW,
          startMissionButtonH,
          10,
        );
      }

      fill(255);
      textAlign(CENTER, CENTER);
      text(
        startMissionButtonLabel,
        startMissionButtonX + startMissionButtonW / 2,
        startMissionButtonY + startMissionButtonH / 2,
      );
    }
  }

  // Transition from the start sequence into active gameplay.
  if (fadeInFromBlack) {
    screenFadeAlpha = max(0, screenFadeAlpha - 8);
    noStroke();
    fill(0, 0, 0, screenFadeAlpha);
    rect(0, 0, width, height);
    if (screenFadeAlpha === 0) {
      fadeInFromBlack = false;
      if (gameplayFrozen && !postLandingBriefingActive) {
        postLandingBriefingActive = true;
        postLandingBriefingStartMs = millis();
        sfxMC6();
      }
    }
  }

  if (gameplayFrozen && postLandingBriefingActive) {
    drawPostLandingBriefingOverlay();
  }

  if (cheatPanelVisible) {
    drawCheatPanel();
  }

  if (!gameplayFrozen && airSupply <= 0) {
    gameState = "lose";
    stopMusic();
    if (!playedLoseCue) {
      sfxMC17();
      playedLoseCue = true;
    }
    drawLoseScreen();
    if (cheatPanelVisible) drawCheatPanel();
    noLoop();
    return;
  }

  if (!gameplayFrozen && distance <= 0) {
    gameplayFrozen = true;
    distance = 0;
    baseRevealX = width / 2;
    baseRevealStarted = true;
    justInTimeMessageStartMs = millis();
    touchdownWinFadeActive = false;
    touchdownWinFadeStartMs = 0;
    if (!playedWinCue) {
      sfxMC18();
      playedWinCue = true;
    }
    lastAirDrain = millis();
    return;
  }
}

// =====================
// PLAYER
// =====================
function startLevel3BaseEntryAnimation() {
  if (currentMission !== 3 || level3EntryAnimationActive) return;

  level3EntryAnimationActive = true;
  level3EntryAnimationPhase = "walk";
  level3EntryAnimationStartMs = millis();

  const baseCenterX = baseRevealX !== null ? baseRevealX : width / 2;
  const baseLeftEdge = baseCenterX - 220;
  level3EntryWalkTargetX = constrain(
    baseLeftEdge - 90,
    astronautX + 20,
    width - 80,
  );
  level3EntryJumpTargetX = constrain(
    baseCenterX + 90,
    level3EntryWalkTargetX + 20,
    width - 20,
  );
  level3EntryBaseY = 392;
}

function updateAstronaut() {
  if (gameplayFrozen && !wasGameplayFrozenLastFrame) {
    frozenAstronautBaseY = astronautY;
  }

  // Determine effective movement speed this frame
  let effectiveSpeed = speed;
  if (activeEffect === "slow") {
    effectiveSpeed *= SLOW_MULT; // movement is sluggish
  }

  if (currentMission === 3 && level3EntryAnimationActive) {
    if (level3EntryAnimationPhase === "walk") {
      astronautX = min(astronautX + 3.2, level3EntryWalkTargetX);
      const walkBob = sin(frameCount * 0.24) * 2.6;
      astronautY = constrain(level3EntryBaseY + walkBob, 350, 420);

      if (astronautX >= level3EntryWalkTargetX) {
        level3EntryAnimationPhase = "jump";
        level3EntryAnimationStartMs = millis();
      }
    } else {
      const jumpElapsedMs = millis() - level3EntryAnimationStartMs;
      const jumpPct = constrain(jumpElapsedMs / 700, 0, 1);
      const jumpArc = sin(jumpPct * PI) * 72;
      astronautX = lerp(
        level3EntryWalkTargetX,
        level3EntryJumpTargetX,
        jumpPct,
      );
      astronautY = constrain(level3EntryBaseY - jumpArc, 300, 420);

      if (jumpPct >= 1) {
        level3EntryAnimationActive = false;
        level3EntryAnimationPhase = "walk";
        gameState = "win";
        gameplayFrozen = false;
        justInTimeMessageStartMs = 0;
        touchdownWinFadeActive = false;
        touchdownWinFadeStartMs = 0;
      }
    }
  } else if (!gameplayFrozen) {
    if (activeEffect === "thrusterFailure") {
      if (mouseIsPressed) {
        astronautY -= effectiveSpeed;
      } else {
        astronautY += effectiveSpeed;
      }
    } else {
      if (keyIsDown(87)) astronautY -= effectiveSpeed;
      if (keyIsDown(83)) astronautY += effectiveSpeed;
    }

    astronautY = constrain(astronautY, 0, 420);

    // Advance spin angle each frame while spinning
    if (activeEffect === "spin") {
      spinAngle += SPIN_RATE;
    }
  } else if (level3TrackpadControlsReady()) {
    if (mouseIsPressed) {
      astronautY -= effectiveSpeed;
    } else {
      astronautY += effectiveSpeed;
    }

    astronautY = constrain(astronautY, 0, 420);
  } else if (thrusterControlPromptActive) {
    if (keyIsDown(87)) {
      astronautY -= effectiveSpeed;
      thrusterUpPressed = true;
    }
    if (keyIsDown(83)) {
      astronautY += effectiveSpeed;
      thrusterDownPressed = true;
    }

    astronautY = constrain(astronautY, 0, 420);
  } else {
    // While frozen, keep a gentle idle bob so the astronaut feels alive.
    astronautY = constrain(
      frozenAstronautBaseY + sin(frameCount * 0.02) * 8,
      0,
      420,
    );
  }

  wasGameplayFrozenLastFrame = gameplayFrozen;

  // Decide whether to draw (blink logic unchanged)
  let shouldDrawAstronaut = true;
  if (blinkFramesLeft > 0) {
    let toggleIndex = floor(blinkFramesLeft / BLINK_TOGGLE_EVERY);
    shouldDrawAstronaut = toggleIndex % 2 === 0;
    blinkFramesLeft--;
  }

  if (shouldDrawAstronaut) {
    let aw = 75,
      ah = 110;
    const astronautCenterX = astronautX + 25;
    const astronautCenterY = astronautY + 40;

    if (activeEffect === "spin") {
      push();
      translate(astronautCenterX, astronautCenterY);
      rotate(spinAngle);
      image(imgDefaultPose, 0, 0, aw, ah);
      pop();
    } else {
      image(imgDefaultPose, astronautCenterX, astronautCenterY, aw, ah);
    }

    if (isShieldActive()) {
      push();
      ellipseMode(CENTER);
      noStroke();
      fill(80, 170, 255, 35);
      circle(astronautCenterX, astronautCenterY, 130);
      stroke(120, 200, 255, 150);
      strokeWeight(4);
      noFill();
      circle(astronautCenterX, astronautCenterY, 130);
      pop();
    }
  }
}

function drawAirPulses() {
  noStroke();

  for (let i = airPulses.length - 1; i >= 0; i--) {
    let p = airPulses[i];

    if (activeEffect === "spin") {
      fill(255, 210, 30, p.alpha);
    } else if (activeEffect === "thrusterFailure") {
      fill(194, 36, 128, p.alpha);
    } else if (activeEffect === "shieldFailure") {
      fill(255, 145, 40, p.alpha);
    } else if (activeEffect === "slow") {
      fill(255, 55, 55, p.alpha);
    } else {
      fill(180, 220, 255, p.alpha);
    }
    circle(p.x, p.y, p.size);

    p.x -= p.speedX;
    p.alpha -= 3;
    p.size += 0.2;

    if (p.alpha <= 0 || p.x < -20) {
      airPulses.splice(i, 1);
    }
  }
}

// =====================
// ENVIRONMENT
// =====================
function drawMars() {
  if (currentMission === 3) {
    background(12, 2, 24);
  } else if (currentMission === 2) {
    background(1, 14, 16);
  } else {
    background(20, 8, 2);
  }

  const touchdownFrozen =
    gameState === "playing" &&
    gameplayFrozen &&
    distance <= 0 &&
    baseRevealStarted &&
    baseRevealX !== null;
  const level2FrozenIntro =
    currentMission >= 2 && gameState === "playing" && gameplayFrozen;
  const freezeStarScroll = touchdownFrozen || level2FrozenIntro;

  // Draw the Mars scenery in the background for atmosphere.
  fill(255);
  noStroke();
  for (let s of stars) {
    if (!freezeStarScroll) {
      s.x -= gameSpeed * 0.9;
    }
    if (s.x < 0) s.x += width;
    circle(s.x, s.y, 2);
  }

  // Reveal the base during the final segment, once obstacle spawning has stopped.
  if (imgBase && distance <= BASE_REVEAL_DISTANCE) {
    // Start fully off-screen so the base eases in from the right instead of popping in.
    const baseStartX = width + 380;
    const baseCenterX = width / 2;

    if (!baseRevealStarted) {
      baseRevealX = baseStartX;
      baseRevealStarted = true;
    }

    if (!gameplayFrozen) {
      baseRevealX -= gameSpeed;

      // Keep end timing locked: distance hits 0 exactly when base reaches center.
      let remainingPct = constrain(
        (baseRevealX - baseCenterX) / (baseStartX - baseCenterX),
        0,
        1,
      );
      distance = BASE_REVEAL_DISTANCE * remainingPct;

      if (baseRevealX <= baseCenterX) {
        baseRevealX = baseCenterX;
        distance = 0;
      }
    }

    drawImageFitCenter(imgBase, baseRevealX, 430, 720, 510);
  } else {
    baseRevealX = null;
    baseRevealStarted = false;
    removedFinalTwoObstacles = false;
  }

  // -------------------------------------------------
  // Ground
  // -------------------------------------------------
  noStroke();
  if (currentMission === 3) {
    fill(48, 24, 86);
  } else if (currentMission === 2) {
    fill(14, 82, 88);
  } else {
    fill(170, 75, 45);
  }
  rect(0, 500, width, 100);

  // Soft highlight on the ground
  if (currentMission === 3) {
    fill(96, 58, 150, 80);
  } else if (currentMission === 2) {
    fill(42, 132, 138, 80);
  } else {
    fill(210, 115, 70, 60);
  }
  rect(0, 500, width, 8);
}

// =====================
// OBSTACLES
// =====================
function drawObstacles() {
  if (hitCooldownFrames > 0 && !gameplayFrozen) hitCooldownFrames--;

  for (let i = obstacles.length - 1; i >= 0; i--) {
    let o = obstacles[i];

    const isLevel2Obstacle = o.type === "cloud" || o.type === "alien";
    const isLevel3Obstacle = o.type === "spike" || o.type === "borderSpike";
    let w = 120;
    let h = 75;

    if (currentMission === 2 && !isLevel2Obstacle) {
      obstacles.splice(i, 1);
      continue;
    }

    if (currentMission === 3 && !isLevel3Obstacle) {
      obstacles.splice(i, 1);
      continue;
    }

    if (
      currentMission === 1 &&
      (o.type === "cloud" ||
        o.type === "alien" ||
        o.type === "spike" ||
        o.type === "borderSpike")
    ) {
      obstacles.splice(i, 1);
      continue;
    }

    if (o.type === "cloud") {
      // Toxic cloud cluster for Level 2+.
      image(
        o.img,
        o.x + o.w/2,
        o.y + o.h/2,
        o.w,
        o.h
      );
    } else if (o.type === "spike") {
      // Level 3 hazards: inverted crystal-like triangles.
      image(imgCrystalWall, o.x, o.y, o.w, o.h);
    } else if (o.type === "borderSpike") {
      // Occasional large border-attached crystals for Level 3.
      image(imgCrystalWall, o.x, o.y, o.w, o.h);

      if (o.edge === "top") {
        image(imgCrystalWall, o.x, o.y, o.w, o.h);

      } else {
        image(imgCrystalWall, o.x, o.y, o.w, o.h);

      }

      if (
        !gameplayFrozen &&
        currentMission === 3 &&
        o.edge === "top" &&
        random() < BORDER_CRYSTAL_DROP_CHANCE
      ) {
        spawnBorderCrystalShard(o);
      }
    } else if (o.type === "alien") {
      // Ground aliens for Level 2 that patrol left.
      image(
        imgAlien,
        o.x + o.w/2,
        o.y + o.h/2,
        45,
        45
      );

      // Tiny leg animation to suggest walking.
      const stepOffset = frameCount % 20 < 10 ? 0 : 2;
      fill(45, 160, 75);
      rect(o.x + 4, o.y + o.h - 4 + stepOffset, 7, 4, 2);
      rect(o.x + o.w - 11, o.y + o.h - 4 + (2 - stepOffset), 7, 4, 2);

      if (
        !gameplayFrozen &&
        currentMission >= 2 &&
        !o.hasThrown &&
        o.x + o.w / 2 >= width / 2 &&
        o.nextThrowAt !== undefined &&
        frameCount >= o.nextThrowAt
      ) {
        spawnAlienProjectile(o);
        o.hasThrown = true;
      }
    } else {
      // Draw rock image centred on its bounding box
      image(o.img, o.x + o.w / 2, o.y + o.h / 2, o.w, o.h);
    }

    if (!gameplayFrozen) {
      const obstacleSpeed =
        o.type === "alien" ? gameSpeed * ALIEN_SPEED_MULT : gameSpeed;
      o.x -= obstacleSpeed;

      const hasFullyLeftScreen =
        o.type === "borderSpike" ? o.x + o.w < 0 : o.x < -100;
      if (hasFullyLeftScreen) {
        obstacles.splice(i, 1);
        continue;
      }

      // Collision
      let hit = obstacleHitAstronaut(o);
      if (hit && !o.hasHitAstronaut) {
        airSupply -= AIR_SUPPLY_STEP;
        o.hasHitAstronaut = true;
        sfxHit();
        blinkFramesLeft = BLINK_TOGGLES * BLINK_TOGGLE_EVERY;
        hitCooldownFrames = 20;
      }

      if (!hit) {
        o.hasHitAstronaut = false;
      }
    }
  }
}

// =====================
// UI
// =====================
function drawUI() {
  // Air bar background
  noStroke();
  fill(0, 0, 0, 100);
  rect(15, 15, 200, 24, 4);

  // Air bar fill — colour changes with supply
  let pct = constrain(airSupply / 100, 0, 1);
  if (pct > 0.5) fill(60, 200, 120);
  else if (pct > 0.25) fill(230, 160, 30);
  else fill(220, 60, 50);

  if (pct <= 0.25) {
    if (!lowAirWarningPlayed) {
      sfxMCWarning();
      lowAirWarningPlayed = true;
      lowAirWarningTextStartMs = millis();
      lowAirWarningTextUntilMs = lowAirWarningTextStartMs + 2000;
    }
  } else {
    lowAirWarningPlayed = false;
  }

  rect(16, 16, 200 * pct, 24, 4);

  // Air label
  fill(255);
  textSize(18);
  textAlign(LEFT, CENTER);
  text("AIR", 24, 30);

  // Status bar on the right, matching AIR bar dimensions.
  const statusBarX = width - 15 - 280;
  const statusBarY = 15;
  const statusBarW = 280;
  const statusBarH = 24;

  noStroke();
  fill(0, 0, 0, 100);
  rect(statusBarX, statusBarY, statusBarW, statusBarH, 4);

  let statusR = 60;
  let statusG = 200;
  let statusB = 120;
  if (activeEffect === "slow") {
    statusR = 255;
    statusG = 55;
    statusB = 55;
  } else if (activeEffect === "shieldFailure") {
    statusR = 255;
    statusG = 145;
    statusB = 40;
  } else if (activeEffect === "thrusterFailure") {
    statusR = 194;
    statusG = 36;
    statusB = 128;
  } else if (activeEffect === "spin") {
    statusR = 255;
    statusG = 210;
    statusB = 30;
  }

  fill(statusR, statusG, statusB, 150);
  rect(statusBarX + 1, statusBarY + 1, statusBarW - 2, statusBarH - 2, 4);

  fill(255);
  textSize(18);
  textAlign(LEFT, CENTER);
  text("STATUS:", statusBarX + 8, statusBarY + statusBarH / 2 + 1);

  textAlign(RIGHT, CENTER);
  text(
    statusText,
    statusBarX + statusBarW - 8,
    statusBarY + statusBarH / 2 + 1,
  );

  // Distance bar along the bottom
  let barX = 15;
  let barY = height - 40;
  let barW = width - 30;
  let barH = 28;

  fill(0, 0, 0, 120);
  rect(barX, barY, barW, barH, 6);
  fill(80, 140, 230);
  rect(barX, barY, barW * distanceBarDisplay, barH, 5);

  fill(235);
  textSize(18);
  textAlign(LEFT, CENTER);
  text("PROGRESS TO BASE", barX + 8, barY + barH / 2 + 1);

  textAlign(RIGHT, CENTER);
  text(floor(distance) + "m", barX + barW - 8, barY + barH / 2 + 1);
}

// =====================
// WIN / LOSE SCREENS
// =====================
function drawImageFitCenter(img, cx, cy, maxW, maxH) {
  if (!img) return;

  let aspect = 1;
  if (img.width > 0 && img.height > 0) {
    aspect = img.width / img.height;
  }

  let w = maxW;
  let h = maxH;
  if (w / h > aspect) {
    w = h * aspect;
  } else {
    h = w / aspect;
  }

  image(img, cx, cy, w, h);
}

function drawLoseScreen() {
  background(10, 20, 50);

  fill(255);
  noStroke();
  for (let s of stars) {
    circle(s.x, s.y, 2);
  }

  drawImageFitCenter(imgDeathPose, width / 2, height / 2 - 120, 100, 130);
  fill(255, 0, 0, 150);
  textAlign(CENTER);
  textSize(45);
  text("YOU RAN OUT OF AIR!", width / 2, height / 2 - 20);

  textSize(22);
  fill(255, 255, 255, 175);
  text("Press R to restart mission", width / 2, height / 2 + 50);
  text("Press H to return to home screen", width / 2, height / 2 + 84);
  fill(255, 255, 255, 100);
  text("TIP: press P to pause and unpause the game", width / 2, height - 50);
}

function drawWinScreen() {
  background(10, 20, 50);

  fill(255);
  noStroke();
  for (let s of stars) {
    circle(s.x, s.y, 2);
  }

  const centerY = height / 2;
  const winTitle = "MISSION " + currentMission + " ACCOMPLISHED!";

  drawImageFitCenter(imgCelebratoryPose, width / 2, centerY - 70, 80, 110);
  fill(60, 180, 100);
  textSize(45);
  textAlign(CENTER);
  text(winTitle, width / 2, centerY + 18);

  const nextMissionButtonW = 210;
  const nextMissionButtonH = 46;
  const nextMissionButtonX = width / 2 - nextMissionButtonW / 2;
  const nextMissionButtonY = centerY + 78;

  fill(70, 120, 210);
  noStroke();
  rect(
    nextMissionButtonX,
    nextMissionButtonY,
    nextMissionButtonW,
    nextMissionButtonH,
    12,
  );

  if (
    mouseX > nextMissionButtonX &&
    mouseX < nextMissionButtonX + nextMissionButtonW &&
    mouseY > nextMissionButtonY &&
    mouseY < nextMissionButtonY + nextMissionButtonH
  ) {
    fill(255, 255, 255, 35);
    rect(
      nextMissionButtonX,
      nextMissionButtonY,
      nextMissionButtonW,
      nextMissionButtonH,
      12,
    );
  }

  fill(255);
  textSize(22);
  textAlign(CENTER, CENTER);
  text(
    "Next Mission",
    nextMissionButtonX + nextMissionButtonW / 2,
    nextMissionButtonY + nextMissionButtonH / 2 + 1,
  );

  textSize(24);
  fill(255, 255, 255, 175);
  text("Press H to return to home screen", width / 2, height - 50);
}

// =====================
// START SCREEN
// =====================
function drawStartScreen() {
  background(10, 20, 50);

  // Draw the Mars scenery in the background for atmosphere.
  fill(255);
  noStroke();
  for (let s of stars) {
    s.x -= gameSpeed * 0.9;
    if (s.x < 0) s.x += width;
    circle(s.x, s.y, 2);
  }

  if (launchTransitionActive) {
    launchRocketX += 8;
    drawStartRocket(launchRocketX, launchRocketY, START_ROCKET_SIZE);

    screenFadeAlpha = min(255, screenFadeAlpha + 6);
    noStroke();
    fill(0, 0, 0, screenFadeAlpha);
    rect(0, 0, width, height);

    if (launchRocketX > width + 120 && screenFadeAlpha >= 255) {
      launchTransitionActive = false;
      fadeInFromBlack = true;
      gameState = "playing";
      lastAirDrain = millis();
      gameplayFrozen = true;
    }
    return;
  }

  // Sideways rocket placeholder with smooth, slow bobbing motion.
  const rocketBobY = sin(frameCount * 0.03) * 8;
  const rocketTargetBaseY = showTutorialMessage ? 230 : 300;
  rocketBaseYDisplay = lerp(rocketBaseYDisplay, rocketTargetBaseY, 0.05);
  drawStartRocket(
    width / 2,
    rocketBaseYDisplay + rocketBobY,
    START_ROCKET_SIZE,
  );

  if (showTutorialMessage) {
    const copyButtonX = width / 2 - COPY_BUTTON_W / 2;
    fill(220);
    textAlign(CENTER);
    textSize(22);

    if (tutorialMessageStep === 1) {
      let elapsedMs = millis() - tutorialMessageStartMs;
      let charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);
      charsVisible = constrain(charsVisible, 0, TUTORIAL_MESSAGE_1.length);
      text(TUTORIAL_MESSAGE_1.substring(0, charsVisible), width / 2, 490);

      if (charsVisible >= TUTORIAL_MESSAGE_1.length) {
        fill(80, 140, 230);
        noStroke();
        rect(copyButtonX, COPY_BUTTON_Y, COPY_BUTTON_W, COPY_BUTTON_H, 10);

        if (
          mouseX > copyButtonX &&
          mouseX < copyButtonX + COPY_BUTTON_W &&
          mouseY > COPY_BUTTON_Y &&
          mouseY < COPY_BUTTON_Y + COPY_BUTTON_H
        ) {
          fill(255, 255, 255, 35);
          rect(copyButtonX, COPY_BUTTON_Y, COPY_BUTTON_W, COPY_BUTTON_H, 10);
        }

        fill(255);
        textSize(20);
        textAlign(CENTER, CENTER);
        text("Copy!", width / 2, COPY_BUTTON_Y + COPY_BUTTON_H / 2);
      }
    } else if (tutorialMessageStep === 2) {
      let elapsedMs = millis() - tutorialMessageStartMs;
      let charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);
      charsVisible = constrain(charsVisible, 0, TUTORIAL_MESSAGE_2.length);
      text(TUTORIAL_MESSAGE_2.substring(0, charsVisible), width / 2, 490);

      if (charsVisible >= TUTORIAL_MESSAGE_2.length) {
        fill(80, 140, 230);
        noStroke();
        rect(copyButtonX, COPY_BUTTON_Y, COPY_BUTTON_W, COPY_BUTTON_H, 10);

        if (
          mouseX > copyButtonX &&
          mouseX < copyButtonX + COPY_BUTTON_W &&
          mouseY > COPY_BUTTON_Y &&
          mouseY < COPY_BUTTON_Y + COPY_BUTTON_H
        ) {
          fill(255, 255, 255, 35);
          rect(copyButtonX, COPY_BUTTON_Y, COPY_BUTTON_W, COPY_BUTTON_H, 10);
        }

        fill(255);
        textSize(20);
        textAlign(CENTER, CENTER);
        text("Copy...", width / 2, COPY_BUTTON_Y + COPY_BUTTON_H / 2);
      }
    } else if (tutorialMessageStep === 3) {
      let elapsedMs = millis() - tutorialMessageStartMs;
      let charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);
      charsVisible = constrain(charsVisible, 0, TUTORIAL_MESSAGE_3.length);
      text(TUTORIAL_MESSAGE_3.substring(0, charsVisible), width / 2, 490);

      if (charsVisible >= TUTORIAL_MESSAGE_3.length) {
        fill(80, 140, 230);
        noStroke();
        rect(copyButtonX, COPY_BUTTON_Y, COPY_BUTTON_W, COPY_BUTTON_H, 10);

        if (
          mouseX > copyButtonX &&
          mouseX < copyButtonX + COPY_BUTTON_W &&
          mouseY > COPY_BUTTON_Y &&
          mouseY < COPY_BUTTON_Y + COPY_BUTTON_H
        ) {
          fill(255, 255, 255, 35);
          rect(copyButtonX, COPY_BUTTON_Y, COPY_BUTTON_W, COPY_BUTTON_H, 10);
        }

        fill(255);
        textSize(20);
        textAlign(CENTER, CENTER);
        text("Copy...", width / 2, COPY_BUTTON_Y + COPY_BUTTON_H / 2);
      }
    } else if (tutorialMessageStep === 4) {
      let elapsedMs = millis() - tutorialMessageStartMs;
      let charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);
      charsVisible = constrain(charsVisible, 0, TUTORIAL_MESSAGE_4.length);
      text(TUTORIAL_MESSAGE_4.substring(0, charsVisible), width / 2, 490);

      if (charsVisible >= TUTORIAL_MESSAGE_4.length) {
        fill(80, 140, 230);
        noStroke();
        rect(copyButtonX, COPY_BUTTON_Y, COPY_BUTTON_W, COPY_BUTTON_H, 10);

        if (
          mouseX > copyButtonX &&
          mouseX < copyButtonX + COPY_BUTTON_W &&
          mouseY > COPY_BUTTON_Y &&
          mouseY < COPY_BUTTON_Y + COPY_BUTTON_H
        ) {
          fill(255, 255, 255, 35);
          rect(copyButtonX, COPY_BUTTON_Y, COPY_BUTTON_W, COPY_BUTTON_H, 10);
        }

        fill(255);
        textSize(20);
        textAlign(CENTER, CENTER);
        text("Copy!", width / 2, COPY_BUTTON_Y + COPY_BUTTON_H / 2);
      }
    } else {
      let elapsedMs = millis() - tutorialMessageStartMs;
      let charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);
      charsVisible = constrain(charsVisible, 0, TUTORIAL_MESSAGE_5.length);
      text(TUTORIAL_MESSAGE_5.substring(0, charsVisible), width / 2, 490);

      if (charsVisible >= TUTORIAL_MESSAGE_5.length) {
        textSize(20);
        const finalButtonW =
          textWidth(FINAL_BUTTON_LABEL) + FINAL_BUTTON_PADDING_X * 2;
        const finalButtonX = width / 2 - finalButtonW / 2;

        fill(80, 140, 230);
        noStroke();
        rect(finalButtonX, COPY_BUTTON_Y, finalButtonW, COPY_BUTTON_H, 10);

        if (
          mouseX > finalButtonX &&
          mouseX < finalButtonX + finalButtonW &&
          mouseY > COPY_BUTTON_Y &&
          mouseY < COPY_BUTTON_Y + COPY_BUTTON_H
        ) {
          fill(255, 255, 255, 35);
          rect(finalButtonX, COPY_BUTTON_Y, finalButtonW, COPY_BUTTON_H, 10);
        }

        fill(255);
        textSize(20);
        textAlign(CENTER, CENTER);
        text(FINAL_BUTTON_LABEL, width / 2, COPY_BUTTON_Y + COPY_BUTTON_H / 2);
      }
    }
    return;
  }

  // Title at the top
  fill(255);
  textAlign(CENTER);
  textSize(45);
  text("THE UNLUCKY ASTRONAUT", width / 2, 100);

  // Menu buttons
  const buttonY = 490;
  const buttonW = 132;
  const buttonH = 46;
  const gap = 18;
  const tutorialX = width / 2 - buttonW - gap / 2;
  const startX = width / 2 + gap / 2;

  fill(60, 180, 100);
  noStroke();
  rect(startX, buttonY, buttonW, buttonH, 12);
  fill(70, 120, 210);
  rect(tutorialX, buttonY, buttonW, buttonH, 12);

  // Subtle hover effect
  if (
    mouseX > startX &&
    mouseX < startX + buttonW &&
    mouseY > buttonY &&
    mouseY < buttonY + buttonH
  ) {
    fill(255, 255, 255, 35);
    rect(startX, buttonY, buttonW, buttonH, 12);
  }
  if (
    mouseX > tutorialX &&
    mouseX < tutorialX + buttonW &&
    mouseY > buttonY &&
    mouseY < buttonY + buttonH
  ) {
    fill(255, 255, 255, 35);
    rect(tutorialX, buttonY, buttonW, buttonH, 12);
  }

  fill(255);
  textAlign(CENTER, CENTER);
  textSize(20);
  text("START", startX + buttonW / 2, buttonY + buttonH / 2 + 1);
  textSize(20);
  text("TUTORIAL", tutorialX + buttonW / 2, buttonY + buttonH / 2 + 1);
}

function drawStartRocket(cx, cy, size) {
  if (!imgRocket2) return;

  let maxW = size * 1.4;
  let maxH = size;
  let aspect = 1;

  if (imgRocket2.width > 0 && imgRocket2.height > 0) {
    aspect = imgRocket2.width / imgRocket2.height;
  }

  let w = maxW;
  let h = maxH;
  if (w / h > aspect) {
    w = h * aspect;
  } else {
    h = w / aspect;
  }

  image(imgRocket2, cx, cy, w, h);
}

function drawPausedScreen() {
  background(10, 20, 50);

  fill(255);
  noStroke();
  for (let s of stars) {
    circle(s.x, s.y, 2);
  }

  fill(255);
  textAlign(CENTER);
  textSize(64);
  text("PAUSED", width / 2, height / 2 - 20);

  textSize(22);
  fill(210);
  text("Press P to resume", width / 2, height / 2 + 50);
  text("Press H to return to home screen", width / 2, height / 2 + 84);
}

function drawCheatPanel() {
  const panelX = 16;
  const panelY = 16;
  const panelW = 360;
  const panelH = 175;

  push();

  noStroke();
  fill(0, 0, 0, 170);
  rect(panelX, panelY, panelW, panelH, 10);

  fill(235);
  textAlign(LEFT, TOP);
  textSize(16);
  text("CHEAT PANEL", panelX + 12, panelY + 10);
  textSize(15);
  text("1, 2, 3: jump to that level", panelX + 12, panelY + 40);
  text("e: skip to end of level", panelX + 12, panelY + 65);
  text("h: jump to home screen", panelX + 12, panelY + 90);
  text("m: jump to mission accomplished screen", panelX + 12, panelY + 115);
  text("o: jump to game over screen", panelX + 12, panelY + 140);

  pop();
}

function jumpToCheatLevel(level) {
  if (level < 1 || level > 3) return;

  obstaclesPerWave = level;
  nextObstacleIncreaseAt = level * 400;
  distance = startingDistance - (level - 1) * 400;
  distance = constrain(distance, 0, startingDistance);
}

function jumpToCheatLevelEnd() {
  gameState = "playing";
  gameplayFrozen = false;
  distance = 50;
  loop();
}

function jumpToCheatScreen(targetState) {
  if (targetState === "start") {
    resetGameToStart();
    return;
  }

  gameState = targetState;
  gameplayFrozen = false;
  stopMusic();
  loop();
}

function startMissionLevel(level, freezeOnStart = false) {
  currentMission = level;

  astronautX = 150;
  astronautY = 400;

  clearMissionObjects();
  obstacleTimer = 0;
  obstacleInterval = 120;
  obstaclesPerWave = 1;
  nextObstacleIncreaseAt = 400;

  airSupply = 100;
  startingDistance = level === 3 ? 2000 : level === 2 ? 1750 : 1500;
  distance = startingDistance;
  distanceBarDisplay = 0;
  lowAirWarningPlayed = false;
  lowAirWarningTextStartMs = 0;
  lowAirWarningTextUntilMs = 0;
  lastAirDrain = millis();

  airPulses = [];
  alienProjectiles = [];
  airBubbles = [];
  level2AirBubblesSpawned = 0;
  blinkFramesLeft = 0;
  hitCooldownFrames = 0;

  stardustParticles = [];
  stardustTimer = 0;
  stardustInterval = 170;

  activeEffect = null;
  activeEffectStartMs = 0;
  statusText = "STABLE";
  spinAngle = 0;

  justInTimeMessageStartMs = 0;
  touchdownWinFadeActive = false;
  touchdownWinFadeStartMs = 0;

  baseRevealX = null;
  baseRevealStarted = false;
  removedFinalTwoObstacles = false;

  playedLoseCue = false;
  playedWinCue = false;

  gameSpeed = level === 3 ? 7 : level === 2 ? 6 : 5;
  gameState = "playing";
  gameplayFrozen = freezeOnStart;
  level2IntroActive = freezeOnStart && level >= 2;
  level2IntroMessageStartMs = 0;
  level2IntroStep = 1;
  level2ShieldKeyPressed = false;
  level3TrackpadPressed = false;
  level3TrackpadReleased = false;
  level3EntryAnimationActive = false;
  level3EntryAnimationPhase = "walk";
  level3EntryAnimationStartMs = 0;
  level3EntryWalkTargetX = 0;
  level3EntryJumpTargetX = 0;
  level3EntryBaseY = 0;

  if (level2IntroActive) {
    frozenAstronautBaseY = astronautY;
    level2IntroMessageStartMs = millis();
    if (level === 3) {
      sfxL3MC1();
    } else {
      sfxL2MC1();
    }
  }

  if (level === 3) {
    playBackgroundTrack(bgMusicSaturn, true);
  } else if (level >= 2) {
    playBackgroundTrack(bgMusicJupiter, true);
  } else {
    playBackgroundTrack(bgMusic, true);
  }

  loop();
}

function drawPostLandingBriefingOverlay() {
  const panelW = min(width - 160, 900);
  const panelH = 210;
  const panelX = width / 2 - panelW / 2;
  const panelY = height / 2 - panelH / 2;

  const elapsedMs = millis() - postLandingBriefingStartMs;
  let charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);
  charsVisible = constrain(charsVisible, 0, POST_LANDING_MESSAGE.length);

  fill(230);
  textAlign(CENTER);
  textSize(20);
  text(
    POST_LANDING_MESSAGE.substring(0, charsVisible),
    width / 2,
    height / 2 - 25,
  );

  if (charsVisible >= POST_LANDING_MESSAGE.length) {
    textSize(20);
    const btnW =
      textWidth(POST_LANDING_BUTTON_LABEL) + POST_LANDING_BUTTON_PADDING_X * 2;
    const btnX = width / 2 - btnW / 2;
    const btnY = height / 2 + 28;

    fill(80, 140, 230);
    noStroke();
    rect(btnX, btnY, btnW, POST_LANDING_BUTTON_H, 10);

    if (
      mouseX > btnX &&
      mouseX < btnX + btnW &&
      mouseY > btnY &&
      mouseY < btnY + POST_LANDING_BUTTON_H
    ) {
      fill(255, 255, 255, 35);
      rect(btnX, btnY, btnW, POST_LANDING_BUTTON_H, 10);
    }

    fill(255);
    textSize(20);
    textAlign(CENTER, CENTER);
    text(
      POST_LANDING_BUTTON_LABEL,
      width / 2,
      btnY + POST_LANDING_BUTTON_H / 2,
    );
  }
}

function resetGameToStart() {
  activeEffectStartMs = 0;
  astronautX = 150;
  astronautY = 400;

  clearMissionObjects();
  obstacleTimer = 0;
  obstacleInterval = 120;
  obstaclesPerWave = 1;
  nextObstacleIncreaseAt = 400;

  airSupply = 100;
  startingDistance = 1500;
  distance = startingDistance;
  distanceBarDisplay = 0;
  lowAirWarningPlayed = false;
  lowAirWarningTextStartMs = 0;
  lowAirWarningTextUntilMs = 0;
  lastAirDrain = millis();

  airPulses = [];
  alienProjectiles = [];
  airBubbles = [];
  level2AirBubblesSpawned = 0;
  blinkFramesLeft = 0;
  hitCooldownFrames = 0;

  stardustParticles = [];
  stardustTimer = 0;
  stardustInterval = 170;

  activeEffect = null;
  statusText = "STABLE";
  spinAngle = 0;

  gameSpeed = 5;
  gameState = "start";
  showTutorialMessage = false;
  tutorialMessageStep = 1;
  rocketBaseYDisplay = 300;
  launchTransitionActive = false;
  fadeInFromBlack = false;
  gameplayFrozen = false;
  postLandingBriefingActive = false;
  postLandingBriefingStartMs = 0;
  airSupplyPromptActive = false;
  airSupplyPromptStartMs = 0;
  navigationPromptActive = false;
  navigationPromptStartMs = 0;
  statusPromptActive = false;
  statusPromptStartMs = 0;
  checklistCompletePromptActive = false;
  checklistCompletePromptStartMs = 0;
  thrusterControlPromptActive = false;
  thrusterControlPromptStartMs = 0;
  thrusterUpPressed = false;
  thrusterDownPressed = false;
  thrusterCompletePromptActive = false;
  thrusterCompletePromptStartMs = 0;
  collisionReminderPromptActive = false;
  collisionReminderPromptStartMs = 0;
  stardustWarningPromptActive = false;
  stardustWarningPromptStartMs = 0;
  oxygenWarningPromptActive = false;
  oxygenWarningPromptStartMs = 0;
  finalSignoffPromptActive = false;
  finalSignoffPromptStartMs = 0;
  justInTimeMessageStartMs = 0;
  touchdownWinFadeActive = false;
  touchdownWinFadeStartMs = 0;
  currentMission = 1;
  level2IntroActive = false;
  level2IntroMessageStartMs = 0;
  level2IntroStep = 1;
  level2ShieldKeyPressed = false;
  level3EntryAnimationActive = false;
  level3EntryAnimationPhase = "walk";
  level3EntryAnimationStartMs = 0;
  level3EntryWalkTargetX = 0;
  level3EntryJumpTargetX = 0;
  level3EntryBaseY = 0;
  screenFadeAlpha = 0;
  launchRocketX = 0;
  launchRocketY = 300;
  baseRevealX = null;
  baseRevealStarted = false;
  removedFinalTwoObstacles = false;
  playedLoseCue = false;
  playedWinCue = false;

  restartMusic();

  loop();
}

function keyPressed() {
  userStartAudio();

  let k = key.toLowerCase();

  if (k === "r" && gameState !== "start") {
    startMissionLevel(currentMission, false);
    return;
  }

  if (k === "c") {
    cheatPanelVisible = !cheatPanelVisible;
    return;
  }

  if (k === "1") {
    startMissionLevel(1, false);
    return;
  }
  if (k === "2") {
    startMissionLevel(2, false);
    return;
  }
  if (k === "3") {
    startMissionLevel(3, false);
    return;
  }
  if (k === "e") {
    jumpToCheatLevelEnd();
    return;
  }
  if (k === "h") {
    jumpToCheatScreen("start");
    return;
  }
  if (k === "m") {
    // Pick the most relevant mission win screen for the current context.
    if (gameState === "start" || currentMission < 2) {
      currentMission = 1;
    } else if (currentMission < 3) {
      currentMission = 2;
    } else {
      currentMission = 3;
    }
    jumpToCheatScreen("win");
    return;
  }
  if (k === "o") {
    jumpToCheatScreen("lose");
    return;
  }

  if (k === "p") {
    if (
      gameState === "playing" &&
      gameplayFrozen &&
      !postLandingBriefingActive
    ) {
      gameplayFrozen = false;
      level2IntroActive = false;
      level2IntroMessageStartMs = 0;
      level2IntroStep = 1;
      level2ShieldKeyPressed = false;
      lastAirDrain = millis();
    } else if (gameState === "playing") {
      gameState = "paused";
      pauseMusic();
    } else if (gameState === "paused") {
      gameState = "playing";
      resumeMusic();
      // Prevent immediate air drain on resume due to elapsed paused time.
      lastAirDrain = millis();
    }
    return;
  }
}

// =====================
// MOUSE CLICK — Menu buttons
// =====================
function mousePressed() {
  // Unlock audio on first interaction
  userStartAudio();

  if (level2IntroActive && currentMission === 3 && gameState === "playing") {
    if (level3TrackpadCheckReady()) {
      level3TrackpadPressed = true;
    }

    const level3IntroMessage =
      level2IntroStep === 1
        ? LEVEL3_WELCOME_MESSAGE
        : level2IntroStep === 2
          ? LEVEL3_CRYSTAL_MESSAGE
          : level2IntroStep === 3
            ? LEVEL3_BACKUP_THRUSTER_MESSAGE
            : level2IntroStep === 4
              ? LEVEL3_BACKUP_CHECK_MESSAGE
              : level2IntroStep === 5
                ? LEVEL3_TRACKPAD_MESSAGE
                : level2IntroStep === 6
                  ? LEVEL3_DEBRIS_SHIELD_MESSAGE
                  : LEVEL3_GOOD_LUCK_MESSAGE;
    const elapsedMs = millis() - level2IntroMessageStartMs;
    const charsVisible = min(
      floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR),
      level3IntroMessage.length,
    );

    if (
      charsVisible >= level3IntroMessage.length &&
      (level2IntroStep !== 5 ||
        (level3TrackpadCheckReady() && level3TrackpadReleased))
    ) {
      textSize(20);
      const level3CopyButtonLabel =
        level2IntroStep === 1
          ? "Copy!"
          : level2IntroStep === 4
            ? "Clear!"
            : level2IntroStep === 5
              ? "Check!"
              : level2IntroStep === 7
                ? "Start mission"
                : "Copy";
      const level3CopyButtonW = textWidth(level3CopyButtonLabel) + 40;
      const level3CopyButtonH = 42;
      const level3CopyButtonX = width / 2 - level3CopyButtonW / 2;
      const level3CopyButtonY = height / 2 + 28;

      if (
        mouseX > level3CopyButtonX &&
        mouseX < level3CopyButtonX + level3CopyButtonW &&
        mouseY > level3CopyButtonY &&
        mouseY < level3CopyButtonY + level3CopyButtonH
      ) {
        if (level2IntroStep === 1) {
          level2IntroStep = 2;
          level2IntroMessageStartMs = millis();
          sfxL3MC2();
        } else if (level2IntroStep === 2) {
          level2IntroStep = 3;
          level2IntroMessageStartMs = millis();
          sfxL3MC3();
        } else if (level2IntroStep === 3) {
          level2IntroStep = 4;
          level2IntroMessageStartMs = millis();
          sfxL3MC4();
        } else if (level2IntroStep === 4) {
          level2IntroStep = 5;
          level2IntroMessageStartMs = millis();
          level3TrackpadPressed = false;
          level3TrackpadReleased = false;
          sfxL3MC5();
        } else if (level2IntroStep === 5) {
          level2IntroStep = 6;
          level2IntroMessageStartMs = millis();
          level3TrackpadPressed = false;
          level3TrackpadReleased = false;
          sfxL3MC6();
        } else if (level2IntroStep === 6) {
          level2IntroStep = 7;
          level2IntroMessageStartMs = millis();
          level3TrackpadPressed = false;
          level3TrackpadReleased = false;
          sfxL3MC7();
        } else {
          level2IntroActive = false;
          level2IntroMessageStartMs = 0;
          level2IntroStep = 1;
          level2ShieldKeyPressed = false;
          level3TrackpadPressed = false;
          level3TrackpadReleased = false;
          gameplayFrozen = false;
          lastAirDrain = millis();
        }
        return;
      }
    }

    return;
  }

  if (level2IntroActive && currentMission === 2 && gameState === "playing") {
    const level2IntroMessage =
      level2IntroStep === 1
        ? LEVEL2_WELCOME_MESSAGE
        : level2IntroStep === 2
          ? LEVEL2_LIFE_MESSAGE
          : level2IntroStep === 3
            ? LEVEL2_SHIELD_MESSAGE
            : level2IntroStep === 4
              ? LEVEL2_SHIELD_ACTIVATE_MESSAGE
              : level2IntroStep === 5
                ? LEVEL2_SHIELD_COMPLETE_MESSAGE
                : level2IntroStep === 6
                  ? LEVEL2_AIR_POCKET_MESSAGE
                  : LEVEL2_MISSION_START_MESSAGE;
    const elapsedMs = millis() - level2IntroMessageStartMs;
    const charsVisible = min(
      floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR),
      level2IntroMessage.length,
    );

    if (charsVisible >= level2IntroMessage.length) {
      if (level2IntroStep === 4 && !level2ShieldKeyPressed) {
        return;
      }

      textSize(20);
      const level2CheckButtonLabel =
        level2IntroStep === 1
          ? "Copy!"
          : level2IntroStep === 2
            ? "Copy"
            : level2IntroStep === 3
              ? "Clear!"
              : level2IntroStep === 4
                ? "Check!"
                : level2IntroStep === 5
                  ? "Copy"
                  : level2IntroStep === 6
                    ? "Copy"
                    : "Start mission";
      const level2CheckButtonW = textWidth(level2CheckButtonLabel) + 40;
      const level2CheckButtonH = 42;
      const level2CheckButtonX = width / 2 - level2CheckButtonW / 2;
      const level2CheckButtonY = height / 2 + 28;

      if (
        mouseX > level2CheckButtonX &&
        mouseX < level2CheckButtonX + level2CheckButtonW &&
        mouseY > level2CheckButtonY &&
        mouseY < level2CheckButtonY + level2CheckButtonH
      ) {
        if (level2IntroStep === 1) {
          level2IntroStep = 2;
          level2IntroMessageStartMs = millis();
          sfxL2MC2();
        } else if (level2IntroStep === 2) {
          level2IntroStep = 3;
          level2IntroMessageStartMs = millis();
          sfxL2MC3();
        } else if (level2IntroStep === 3) {
          level2IntroStep = 4;
          level2IntroMessageStartMs = millis();
          level2ShieldKeyPressed = false;
          sfxL2MC4();
        } else if (level2IntroStep === 4) {
          level2IntroStep = 5;
          level2IntroMessageStartMs = millis();
          sfxL2MC5();
        } else if (level2IntroStep === 5) {
          level2IntroStep = 6;
          level2IntroMessageStartMs = millis();
          sfxL2MC6();
        } else if (level2IntroStep === 6) {
          level2IntroStep = 7;
          level2IntroMessageStartMs = millis();
          sfxL2MC7();
        } else if (level2IntroStep === 7) {
          level2IntroActive = false;
          level2IntroMessageStartMs = 0;
          level2IntroStep = 1;
          level2ShieldKeyPressed = false;
          gameplayFrozen = false;
          lastAirDrain = millis();
        }
        return;
      }
    }

    return;
  }

  if (gameState === "win") {
    const centerY = height / 2;
    const nextMissionButtonW = 210;
    const nextMissionButtonH = 46;
    const nextMissionButtonX = width / 2 - nextMissionButtonW / 2;
    const nextMissionButtonY = centerY + 78;

    if (
      mouseX > nextMissionButtonX &&
      mouseX < nextMissionButtonX + nextMissionButtonW &&
      mouseY > nextMissionButtonY &&
      mouseY < nextMissionButtonY + nextMissionButtonH
    ) {
      if (currentMission === 1) {
        startMissionLevel(2, true);
      } else if (currentMission === 2) {
        startMissionLevel(3, true);
      } else {
        startMissionLevel(3, false);
      }
      return;
    }

    return;
  }

  if (gameState === "playing" && gameplayFrozen && postLandingBriefingActive) {
    const elapsedMs = millis() - postLandingBriefingStartMs;
    const charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);

    if (charsVisible >= POST_LANDING_MESSAGE.length) {
      textSize(18);
      const btnW =
        textWidth(POST_LANDING_BUTTON_LABEL) +
        POST_LANDING_BUTTON_PADDING_X * 2;
      const btnX = width / 2 - btnW / 2;
      const btnY = height / 2 + 28;

      if (
        mouseX > btnX &&
        mouseX < btnX + btnW &&
        mouseY > btnY &&
        mouseY < btnY + POST_LANDING_BUTTON_H
      ) {
        postLandingBriefingActive = false;
        airSupplyPromptActive = true;
        airSupplyPromptStartMs = millis();
        sfxMC7();
        return;
      }
    }
    return;
  }

  if (gameState === "playing" && gameplayFrozen && airSupplyPromptActive) {
    const elapsedMs = millis() - airSupplyPromptStartMs;
    const charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);

    if (charsVisible >= AIR_SUPPLY_PROMPT_MESSAGE.length) {
      textSize(20);
      const airPromptButtonW = textWidth("Check!") + 40;
      const airPromptButtonH = 42;
      const airPromptButtonX = 15;
      const airPromptButtonY = 15 + 24 + 14;

      if (
        mouseX > airPromptButtonX &&
        mouseX < airPromptButtonX + airPromptButtonW &&
        mouseY > airPromptButtonY &&
        mouseY < airPromptButtonY + airPromptButtonH
      ) {
        airSupplyPromptActive = false;
        navigationPromptActive = true;
        navigationPromptStartMs = millis();
        sfxMC8();
        return;
      }
    }

    return;
  }

  if (gameState === "playing" && gameplayFrozen && navigationPromptActive) {
    const elapsedMs = millis() - navigationPromptStartMs;
    const charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);

    if (charsVisible >= NAVIGATION_PROMPT_MESSAGE.length) {
      textSize(20);
      const navPromptButtonW = textWidth("Check!") + 40;
      const navPromptButtonH = 42;
      const navPromptButtonX = width / 2 - navPromptButtonW / 2;
      const navPromptButtonY = height - 40 - navPromptButtonH - 10;

      if (
        mouseX > navPromptButtonX &&
        mouseX < navPromptButtonX + navPromptButtonW &&
        mouseY > navPromptButtonY &&
        mouseY < navPromptButtonY + navPromptButtonH
      ) {
        navigationPromptActive = false;
        statusPromptActive = true;
        statusPromptStartMs = millis();
        sfxMC9();
        return;
      }
    }

    return;
  }

  if (gameState === "playing" && gameplayFrozen && statusPromptActive) {
    const elapsedMs = millis() - statusPromptStartMs;
    const charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);

    if (charsVisible >= STATUS_PROMPT_MESSAGE.length) {
      textSize(20);
      const statusPromptButtonW = textWidth("Check!") + 40;
      const statusPromptButtonH = 42;
      const statusPromptButtonX =
        width - 15 - 280 + (280 - statusPromptButtonW) / 2;
      const statusPromptButtonY = 15 + 24 + 14;

      if (
        mouseX > statusPromptButtonX &&
        mouseX < statusPromptButtonX + statusPromptButtonW &&
        mouseY > statusPromptButtonY &&
        mouseY < statusPromptButtonY + statusPromptButtonH
      ) {
        statusPromptActive = false;
        checklistCompletePromptActive = true;
        checklistCompletePromptStartMs = millis();
        sfxMC10();
        return;
      }
    }

    return;
  }

  if (
    gameState === "playing" &&
    gameplayFrozen &&
    checklistCompletePromptActive
  ) {
    const elapsedMs = millis() - checklistCompletePromptStartMs;
    const charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);

    if (charsVisible >= CHECKLIST_COMPLETE_MESSAGE.length) {
      textSize(20);
      const finalButtonW = textWidth("Clear!") + 40;
      const finalButtonH = 42;
      const finalButtonX = width / 2 - finalButtonW / 2;
      const finalButtonY = height / 2 + 28;

      if (
        mouseX > finalButtonX &&
        mouseX < finalButtonX + finalButtonW &&
        mouseY > finalButtonY &&
        mouseY < finalButtonY + finalButtonH
      ) {
        checklistCompletePromptActive = false;
        thrusterControlPromptActive = true;
        thrusterControlPromptStartMs = millis();
        thrusterUpPressed = false;
        thrusterDownPressed = false;
        sfxMC11();
        return;
      }
    }

    return;
  }

  if (
    gameState === "playing" &&
    gameplayFrozen &&
    thrusterControlPromptActive
  ) {
    const elapsedMs = millis() - thrusterControlPromptStartMs;
    const charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);

    if (
      charsVisible >= THRUSTER_CONTROL_MESSAGE.length &&
      thrusterUpPressed &&
      thrusterDownPressed
    ) {
      textSize(20);
      const thrusterCheckButtonW = textWidth("Check!") + 40;
      const thrusterCheckButtonH = 42;
      const thrusterCheckButtonX = width / 2 - thrusterCheckButtonW / 2;
      const thrusterCheckButtonY = height / 2 + 28;

      if (
        mouseX > thrusterCheckButtonX &&
        mouseX < thrusterCheckButtonX + thrusterCheckButtonW &&
        mouseY > thrusterCheckButtonY &&
        mouseY < thrusterCheckButtonY + thrusterCheckButtonH
      ) {
        thrusterControlPromptActive = false;
        thrusterCompletePromptActive = true;
        thrusterCompletePromptStartMs = millis();
        sfxMC12();
        return;
      }
    }

    return;
  }

  if (
    gameState === "playing" &&
    gameplayFrozen &&
    thrusterCompletePromptActive
  ) {
    const elapsedMs = millis() - thrusterCompletePromptStartMs;
    const charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);

    if (charsVisible >= THRUSTER_COMPLETE_MESSAGE.length) {
      textSize(20);
      const finalCopyButtonW = textWidth("Copy") + 40;
      const finalCopyButtonH = 42;
      const finalCopyButtonX = width / 2 - finalCopyButtonW / 2;
      const finalCopyButtonY = height / 2 + 28;

      if (
        mouseX > finalCopyButtonX &&
        mouseX < finalCopyButtonX + finalCopyButtonW &&
        mouseY > finalCopyButtonY &&
        mouseY < finalCopyButtonY + finalCopyButtonH
      ) {
        thrusterCompletePromptActive = false;
        collisionReminderPromptActive = true;
        collisionReminderPromptStartMs = millis();
        sfxMC13();
        return;
      }
    }

    return;
  }

  if (
    gameState === "playing" &&
    gameplayFrozen &&
    collisionReminderPromptActive
  ) {
    const elapsedMs = millis() - collisionReminderPromptStartMs;
    const charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);

    if (charsVisible >= COLLISION_REMINDER_MESSAGE.length) {
      textSize(20);
      const collisionCopyButtonW = textWidth("Copy") + 40;
      const collisionCopyButtonH = 42;
      const collisionCopyButtonX = width / 2 - collisionCopyButtonW / 2;
      const collisionCopyButtonY = height / 2 + 28;

      if (
        mouseX > collisionCopyButtonX &&
        mouseX < collisionCopyButtonX + collisionCopyButtonW &&
        mouseY > collisionCopyButtonY &&
        mouseY < collisionCopyButtonY + collisionCopyButtonH
      ) {
        collisionReminderPromptActive = false;
        stardustWarningPromptActive = true;
        stardustWarningPromptStartMs = millis();
        sfxMC14();
        return;
      }
    }

    return;
  }

  if (
    gameState === "playing" &&
    gameplayFrozen &&
    stardustWarningPromptActive
  ) {
    const elapsedMs = millis() - stardustWarningPromptStartMs;
    const charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);

    if (charsVisible >= STARDUST_WARNING_MESSAGE.length) {
      textSize(20);
      const stardustCopyButtonW = textWidth("Copy") + 40;
      const stardustCopyButtonH = 42;
      const stardustCopyButtonX = width / 2 - stardustCopyButtonW / 2;
      const stardustCopyButtonY = height / 2 + 28;

      if (
        mouseX > stardustCopyButtonX &&
        mouseX < stardustCopyButtonX + stardustCopyButtonW &&
        mouseY > stardustCopyButtonY &&
        mouseY < stardustCopyButtonY + stardustCopyButtonH
      ) {
        stardustWarningPromptActive = false;
        oxygenWarningPromptActive = true;
        oxygenWarningPromptStartMs = millis();
        sfxMC15();
        return;
      }
    }

    return;
  }

  if (gameState === "playing" && gameplayFrozen && oxygenWarningPromptActive) {
    const elapsedMs = millis() - oxygenWarningPromptStartMs;
    const charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);

    if (charsVisible >= OXYGEN_WARNING_MESSAGE.length) {
      textSize(20);
      const oxygenCopyButtonW = textWidth("Copy") + 40;
      const oxygenCopyButtonH = 42;
      const oxygenCopyButtonX = width / 2 - oxygenCopyButtonW / 2;
      const oxygenCopyButtonY = height / 2 + 28;

      if (
        mouseX > oxygenCopyButtonX &&
        mouseX < oxygenCopyButtonX + oxygenCopyButtonW &&
        mouseY > oxygenCopyButtonY &&
        mouseY < oxygenCopyButtonY + oxygenCopyButtonH
      ) {
        oxygenWarningPromptActive = false;
        finalSignoffPromptActive = true;
        finalSignoffPromptStartMs = millis();
        sfxMC16();
        return;
      }
    }

    return;
  }

  if (gameState === "playing" && gameplayFrozen && finalSignoffPromptActive) {
    const elapsedMs = millis() - finalSignoffPromptStartMs;
    const charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);

    if (charsVisible >= FINAL_SIGNOFF_MESSAGE.length) {
      textSize(20);
      const startMissionButtonW = textWidth("Start Mission") + 40;
      const startMissionButtonH = 42;
      const startMissionButtonX = width / 2 - startMissionButtonW / 2;
      const startMissionButtonY = height / 2 + 28;

      if (
        mouseX > startMissionButtonX &&
        mouseX < startMissionButtonX + startMissionButtonW &&
        mouseY > startMissionButtonY &&
        mouseY < startMissionButtonY + startMissionButtonH
      ) {
        finalSignoffPromptActive = false;
        gameplayFrozen = false;
        lastAirDrain = millis();
        return;
      }
    }

    return;
  }

  if (gameState === "start") {
    if (showTutorialMessage) {
      const elapsedMs = millis() - tutorialMessageStartMs;
      const charsVisible = floor(elapsedMs / TUTORIAL_TYPE_MS_PER_CHAR);
      const currentMessageLen =
        tutorialMessageStep === 1
          ? TUTORIAL_MESSAGE_1.length
          : tutorialMessageStep === 2
            ? TUTORIAL_MESSAGE_2.length
            : tutorialMessageStep === 3
              ? TUTORIAL_MESSAGE_3.length
              : tutorialMessageStep === 4
                ? TUTORIAL_MESSAGE_4.length
                : TUTORIAL_MESSAGE_5.length;
      const copyButtonX = width / 2 - COPY_BUTTON_W / 2;
      textSize(20);
      const finalButtonW =
        textWidth(FINAL_BUTTON_LABEL) + FINAL_BUTTON_PADDING_X * 2;
      const finalButtonX = width / 2 - finalButtonW / 2;

      if (charsVisible >= currentMessageLen) {
        const overGenericCopyButton =
          mouseX > copyButtonX &&
          mouseX < copyButtonX + COPY_BUTTON_W &&
          mouseY > COPY_BUTTON_Y &&
          mouseY < COPY_BUTTON_Y + COPY_BUTTON_H;

        const overFinalButton =
          mouseX > finalButtonX &&
          mouseX < finalButtonX + finalButtonW &&
          mouseY > COPY_BUTTON_Y &&
          mouseY < COPY_BUTTON_Y + COPY_BUTTON_H;

        if (
          (tutorialMessageStep < 5 && overGenericCopyButton) ||
          (tutorialMessageStep === 5 && overFinalButton)
        ) {
          if (tutorialMessageStep === 1) {
            tutorialMessageStep = 2;
            tutorialMessageStartMs = millis();
            sfxMC2();
          } else if (tutorialMessageStep === 2) {
            tutorialMessageStep = 3;
            tutorialMessageStartMs = millis();
            sfxMC3();
          } else if (tutorialMessageStep === 3) {
            tutorialMessageStep = 4;
            tutorialMessageStartMs = millis();
            sfxMC4();
          } else if (tutorialMessageStep === 4) {
            tutorialMessageStep = 5;
            tutorialMessageStartMs = millis();
            sfxMC5();
          } else if (tutorialMessageStep === 5) {
            // Start cinematic launch: rocket exits right, fade out, then fade into gameplay.
            launchTransitionActive = true;
            showTutorialMessage = false;
            launchRocketX = width / 2;
            launchRocketY = rocketBaseYDisplay;
            screenFadeAlpha = 0;
          }
          return;
        }
      }

      return;
    }

    const buttonY = 490;
    const buttonW = 132;
    const buttonH = 46;
    const gap = 18;
    const tutorialX = width / 2 - buttonW - gap / 2;
    const startX = width / 2 + gap / 2;

    if (
      mouseX > startX &&
      mouseX < startX + buttonW &&
      mouseY > buttonY &&
      mouseY < buttonY + buttonH
    ) {
      showTutorialMessage = false;
      tutorialMessageStep = 1;
      gameState = "playing";
      lastAirDrain = millis();
      return;
    }

    if (
      mouseX > tutorialX &&
      mouseX < tutorialX + buttonW &&
      mouseY > buttonY &&
      mouseY < buttonY + buttonH
    ) {
      showTutorialMessage = true;
      tutorialMessageStep = 1;
      tutorialMessageStartMs = millis();
      sfxMC1();
      return;
    }
  }
}

function mouseReleased() {
  if (level3TrackpadCheckReady() && level3TrackpadPressed) {
    level3TrackpadReleased = true;
  }
}

// =====================
// Stardust
// =====================
function spawnStardust() {
  let t =
    currentMission === 3
      ? random(["slow", "spin", "shieldFailure", "thrusterFailure"])
      : currentMission >= 2
        ? random(["slow", "spin", "shieldFailure"])
        : random(["slow", "spin"]);
  let yPos = random(60, 420); // can appear at any flight height
  stardustParticles.push({
    x: width + 24,
    y: yPos,
    baseY: yPos, // used for floating sine animation
    floatPhase: random(TWO_PI),
    type: t,
    radius: 9, // collision uses this too
  });
}

function drawSpikyShape(x, y, outerR, innerR, numSpikes) {
  beginShape();
  for (let i = 0; i < numSpikes * 2; i++) {
    let angle = (PI / numSpikes) * i - HALF_PI;
    let r = i % 2 === 0 ? outerR : innerR;
    vertex(x + cos(angle) * r, y + sin(angle) * r);
  }
  endShape(CLOSE);
}

function drawStardust() {
  if (gameplayFrozen) {
    for (let d of stardustParticles) {
      let r, g, b;
      if (d.type === "slow") {
        r = 255;
        g = 55;
        b = 55;
      } else if (d.type === "thrusterFailure") {
        r = 194;
        g = 36;
        b = 128;
      } else if (d.type === "shieldFailure") {
        r = 255;
        g = 145;
        b = 40;
      } else {
        r = 255;
        g = 210;
        b = 30;
      }

      noFill();
      stroke(r, g, b, 28);
      strokeWeight(d.radius * 1.4);
      drawSpikyShape(d.x, d.y, d.radius * 3.6, d.radius * 0.42, 27);
      stroke(r, g, b, 55);
      strokeWeight(d.radius * 0.7);
      drawSpikyShape(d.x, d.y, d.radius * 2.4, d.radius * 4.75, 27);

      stroke(r, g, b, 90);
      strokeWeight(d.radius * 0.35);
      drawSpikyShape(d.x, d.y, d.radius * 1.5, d.radius * 2.5, 27);

      noStroke();
      fill(r, g, b, 210);
      drawSpikyShape(d.x, d.y, d.radius, d.radius * 0.42, 27);
    }
    return;
  }

  for (let i = stardustParticles.length - 1; i >= 0; i--) {
    let d = stardustParticles[i];

    // Float up and down with a slow sine wave
    d.y = d.baseY + sin(frameCount * 0.035 + d.floatPhase) * 16;
    d.x -= gameSpeed * 0.75; // slightly slower than obstacles for readability

    // Remove once it scrolls off screen
    if (d.x < -40) {
      stardustParticles.splice(i, 1);
      continue;
    }

    // --- Glow layers (3 concentric transparent rings) ---
    // Red = slow effect   Yellow = spin effect
    let r, g, b;
    if (d.type === "slow") {
      r = 255;
      g = 55;
      b = 55; // warm red
    } else if (d.type === "thrusterFailure") {
      r = 194;
      g = 36;
      b = 128; // dark pink
    } else if (d.type === "shieldFailure") {
      r = 255;
      g = 145;
      b = 40; // orange
    } else {
      r = 255;
      g = 210;
      b = 30; // golden yellow
    }

    noFill();
    // Outermost ring — very faint
    stroke(r, g, b, 28);
    strokeWeight(d.radius * 1.4);
    drawSpikyShape(d.x, d.y, d.radius * 1.8, d.radius * 0.42, 17);

    // Mid ring
    stroke(r, g, b, 55);
    strokeWeight(d.radius * 0.7);
    drawSpikyShape(d.x, d.y, d.radius * 1.3, d.radius * 0.75, 17);

    // Inner ring
    stroke(r, g, b, 90);
    strokeWeight(d.radius * 0.35);
    drawSpikyShape(d.x, d.y, d.radius * 0.75, d.radius * 0.5, 17);

    // Solid core
    noStroke();
    fill(r, g, b, 210);
    drawSpikyShape(d.x, d.y, d.radius * 0.42, d.radius * 0.32, 17);

    // --- Collision: circle vs astronaut rect ---
    // Find the closest point on the astronaut's bounding box to the stardust centre
    let closestX = constrain(d.x, astronautX, astronautX + 50);
    let closestY = constrain(d.y, astronautY, astronautY + 80);
    let dx = d.x - closestX;
    let dy = d.y - closestY;
    let distSq = dx * dx + dy * dy;

    if (distSq < d.radius * d.radius) {
      activeEffect = d.type;
      if (activeEffect === "spin") {
        statusText = "ORIENTATION LOST";
      } else if (activeEffect === "slow") {
        statusText = "REDUCED MOBILITY";
      } else if (activeEffect === "thrusterFailure") {
        statusText = "THRUSTER FAILURE";
        level3ThrusterSwitchStartMs = millis();
        sfxL3MC8();
      } else if (activeEffect === "shieldFailure") {
        statusText = "SHIELD FAILURE";
      }
      if (activeEffect === "spin") spinAngle = 0;
      activeEffectStartMs = millis();
      sfxBoostUp();
      stardustParticles.splice(i, 1);
    }
  }
}

function drawEffectHUD() {
  if (!activeEffect) return;

  let label, r, g, b;
  if (activeEffect === "slow") {
    label = "SUIT COMPROMISED: SLOWED";
    r = 255;
    g = 55;
    b = 55;
  } else if (activeEffect === "thrusterFailure") {
    label = "SUIT COMPROMISED: THRUSTER FAILURE";
    r = 194;
    g = 36;
    b = 128;
  } else if (activeEffect === "shieldFailure") {
    label = "SUIT COMPROMISED: SHIELD FAILURE";
    r = 255;
    g = 145;
    b = 40;
  } else {
    label = "SUIT COMPROMISED: DISORIENTED";
    r = 255;
    g = 210;
    b = 30;
  }

  // Pill background
  noStroke();
  fill(r, g, b, 40);
  rect(width - 290, 14, 274, 24, 6);

  // Glowing border
  noFill();
  stroke(r, g, b, 100);
  strokeWeight(1);
  rect(width - 290, 14, 274, 24, 6);

  // Label text
  noStroke();
  fill(r, g, b, 230);
  textSize(12);
  textAlign(RIGHT);
  text(label, width - 20, 31);
}

function spawnAirPulse() {
  airPulses.push({
    x: astronautX, // start at astronaut position
    y: astronautY + 40, // vertically centered on the astronaut
    speedX: random(1.5, 3), // drifts leftward
    alpha: 180,
    size: random(8, 16),
  });
}
