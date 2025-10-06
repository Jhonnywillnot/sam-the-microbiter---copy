basic.show_string("WORKING")
for index in range(4):
    music.play(music.string_playable("G E B B C5 G F B ", 240),
        music.PlaybackMode.UNTIL_DONE)