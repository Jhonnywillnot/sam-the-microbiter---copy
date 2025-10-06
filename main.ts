let HungerMeter = 100
while (true) {
    HungerMeter += -10
    if (HungerMeter <= 0) {
        faces.showFace(faces.Eyes.Sad, faces.Mouth.Sulk)
        music.play(music.createSoundExpression(WaveShape.Sine, 1625, 0, 255, 0, 1000, SoundExpressionEffect.Vibrato, InterpolationCurve.Logarithmic), music.PlaybackMode.UntilDone)
    } else {
        basic.pause(1000)
        faces.showFace(faces.Eyes.Open, faces.Mouth.Flat)
        faces.showEyes(faces.Eyes.Shut)
        basic.pause(100)
        faces.showEyes(faces.Eyes.Open)
    }
}
