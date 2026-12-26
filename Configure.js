import { Project, Target, File, FilePath, Directory, Environment, PackageInstaller } from "cppbuild";

Project.setName("SurrealAudio");
Project.addConfiguration("Debug");
Project.addConfiguration("Release");

var musicFiles = [
	"source/data/xg.h",
	"source/loader/i_module.cpp",
	"source/loader/i_module.h",
	"source/loader/test.c",
	"source/mididevices/mididevice.h",
	"source/mididevices/music_base_mididevice.cpp",
	"source/mididevices/music_adlmidi_mididevice.cpp",
	"source/mididevices/music_opl_mididevice.cpp",
	"source/mididevices/music_opnmidi_mididevice.cpp",
	"source/mididevices/music_timiditypp_mididevice.cpp",
	"source/mididevices/music_fluidsynth_mididevice.cpp",
	"source/mididevices/music_softsynth_mididevice.cpp",
	"source/mididevices/music_timidity_mididevice.cpp",
	"source/mididevices/music_wildmidi_mididevice.cpp",
	"source/mididevices/music_wavewriter_mididevice.cpp",
	"source/midisources/midisource.cpp",
	"source/midisources/midisource.h",
	"source/midisources/midisource_mus.cpp",
	"source/midisources/midisource_smf.cpp",
	"source/midisources/midisource_hmi.cpp",
	"source/midisources/midisource_xmi.cpp",
	"source/midisources/midisource_mids.cpp",
	"source/streamsources/music_dumb.cpp",
	"source/streamsources/music_gme.cpp",
	"source/streamsources/music_libsndfile.cpp",
	"source/streamsources/music_libxmp.cpp",
	"source/streamsources/music_opl.cpp",
	"source/streamsources/music_xa.cpp",
	"source/streamsources/streamsource.h",
	"source/musicformats/music_stream.cpp",
	"source/musicformats/music_midi.cpp",
	"source/musicformats/music_cd.cpp",
	"source/decoder/sounddecoder.cpp",
	"source/decoder/sounddecoder.h",
	"source/decoder/sndfile_decoder.cpp",
	"source/decoder/sndfile_decoder.h",
	"source/decoder/sndload.h",
	"source/decoder/mpg123_decoder.cpp",
	"source/decoder/mpg123_decoder.h",
	"source/decoder/mpgload.h",
	"source/decoder/w_zip.h",
	"source/zmusic/configuration.cpp",
	"source/zmusic/zmusic.cpp",
	"source/zmusic/zmusic_internal.h",
	"source/zmusic/critsec.cpp",
	"source/zmusic/critsec.h",
	"source/zmusic/file_zip.cpp",
	"source/zmusic/file_zip.h",
	"source/zmusic/fileio.h",
	"source/zmusic/musinfo.h",
	"source/zmusic/mus2midi.h",
	"source/zmusic/mididefs.h",
	"source/zmusic/midiconfig.h",
	"source/zmusic/m_swap.h",
];

var win32MusicFiles = [
	"source/musicformats/win32/i_cd.cpp",
	"source/musicformats/win32/i_cd.h",
	"source/musicformats/win32/helperthread.cpp",
	"source/musicformats/win32/helperthread.h",
];

var appleMusicFiles = [
	"source/mididevices/music_coremidi_mididevice.mm",
];

var musicIncludes = [
	"include/zmusic.h",
];

var includePaths = [
	"include",
	"source",
	"source/zmusic",
	"thirdparty",
	"thirdparty/adlmidi",
	"thirdparty/dumb/include",
	"thirdparty/fluidsynth/include",
	"thirdparty/game-music-emu",
	"thirdparty/libxmp/include",
	"thirdparty/miniz",
	"thirdparty/oplsynth",
	"thirdparty/opnmidi",
	"thirdparty/timidity",
	"thirdparty/timidityplus",
	"thirdparty/wildmidi",
];

var dumbFiles = [
	"thirdparty/dumb/src/core/unload.c",
	"thirdparty/dumb/src/core/rendsig.c",
	"thirdparty/dumb/src/core/rendduh.c",
	"thirdparty/dumb/src/core/register.c",
	"thirdparty/dumb/src/core/readduh.c",
	"thirdparty/dumb/src/core/rawsig.c",
	"thirdparty/dumb/src/core/makeduh.c",
	"thirdparty/dumb/src/core/loadduh.c",
	"thirdparty/dumb/src/core/dumbfile.c",
	"thirdparty/dumb/src/core/duhtag.c",
	"thirdparty/dumb/src/core/duhlen.c",
	"thirdparty/dumb/src/core/atexit.c",
	"thirdparty/dumb/src/helpers/stdfile.c",
	"thirdparty/dumb/src/helpers/silence.c",
	"thirdparty/dumb/src/helpers/sampbuf.c",
	"thirdparty/dumb/src/helpers/riff.c",
	"thirdparty/dumb/src/helpers/resample.c",
	"thirdparty/dumb/src/helpers/memfile.c",
	"thirdparty/dumb/src/helpers/clickrem.c",
	"thirdparty/dumb/src/helpers/barray.c",
	"thirdparty/dumb/src/it/xmeffect.c",
	"thirdparty/dumb/src/it/readxm2.c",
	"thirdparty/dumb/src/it/readxm.c",
	"thirdparty/dumb/src/it/readstm2.c",
	"thirdparty/dumb/src/it/readstm.c",
	"thirdparty/dumb/src/it/reads3m2.c",
	"thirdparty/dumb/src/it/reads3m.c",
	"thirdparty/dumb/src/it/readriff.c",
	"thirdparty/dumb/src/it/readptm.c",
	"thirdparty/dumb/src/it/readpsm.c",
	"thirdparty/dumb/src/it/readoldpsm.c",
	"thirdparty/dumb/src/it/readokt2.c",
	"thirdparty/dumb/src/it/readokt.c",
	"thirdparty/dumb/src/it/readmtm.c",
	"thirdparty/dumb/src/it/readmod2.c",
	"thirdparty/dumb/src/it/readmod.c",
	"thirdparty/dumb/src/it/readdsmf.c",
	"thirdparty/dumb/src/it/readasy.c",
	"thirdparty/dumb/src/it/readamf2.c",
	"thirdparty/dumb/src/it/readamf.c",
	"thirdparty/dumb/src/it/readam.c",
	"thirdparty/dumb/src/it/read6692.c",
	"thirdparty/dumb/src/it/read669.c",
	"thirdparty/dumb/src/it/ptmeffect.c",
	"thirdparty/dumb/src/it/loadxm2.c",
	"thirdparty/dumb/src/it/loadxm.c",
	"thirdparty/dumb/src/it/loadstm2.c",
	"thirdparty/dumb/src/it/loadstm.c",
	"thirdparty/dumb/src/it/loads3m2.c",
	"thirdparty/dumb/src/it/loads3m.c",
	"thirdparty/dumb/src/it/loadriff2.c",
	"thirdparty/dumb/src/it/loadriff.c",
	"thirdparty/dumb/src/it/loadptm2.c",
	"thirdparty/dumb/src/it/loadptm.c",
	"thirdparty/dumb/src/it/loadpsm2.c",
	"thirdparty/dumb/src/it/loadpsm.c",
	"thirdparty/dumb/src/it/loadoldpsm2.c",
	"thirdparty/dumb/src/it/loadoldpsm.c",
	"thirdparty/dumb/src/it/loadokt2.c",
	"thirdparty/dumb/src/it/loadokt.c",
	"thirdparty/dumb/src/it/loadmtm2.c",
	"thirdparty/dumb/src/it/loadmtm.c",
	"thirdparty/dumb/src/it/loadmod2.c",
	"thirdparty/dumb/src/it/loadmod.c",
	"thirdparty/dumb/src/it/loadasy2.c",
	"thirdparty/dumb/src/it/loadasy.c",
	"thirdparty/dumb/src/it/loadamf2.c",
	"thirdparty/dumb/src/it/loadamf.c",
	"thirdparty/dumb/src/it/load6692.c",
	"thirdparty/dumb/src/it/load669.c",
	"thirdparty/dumb/src/it/itunload.c",
	"thirdparty/dumb/src/it/itrender.c",
	"thirdparty/dumb/src/it/itread2.c",
	"thirdparty/dumb/src/it/itread.c",
	"thirdparty/dumb/src/it/itorder.c",
	"thirdparty/dumb/src/it/itmisc.c",
	"thirdparty/dumb/src/it/itload2.c",
	"thirdparty/dumb/src/it/itload.c",
	"thirdparty/dumb/src/it/readany.c",
	"thirdparty/dumb/src/it/loadany2.c",
	"thirdparty/dumb/src/it/loadany.c",
	"thirdparty/dumb/src/it/readany2.c",
	"thirdparty/dumb/src/helpers/resampler.c",
	"thirdparty/dumb/src/helpers/lpc.c",
];

var dumbIncludePaths = [
	"thirdparty/dumb/include",
];

var adlmidiFiles = [
	"thirdparty/adlmidi/adlmidi_midiplay.cpp",
	"thirdparty/adlmidi/adlmidi_opl3.cpp",
	"thirdparty/adlmidi/adlmidi_private.cpp",
	"thirdparty/adlmidi/adlmidi.cpp",
	"thirdparty/adlmidi/adlmidi_load.cpp",
	"thirdparty/adlmidi/inst_db.cpp",
	"thirdparty/adlmidi/chips/opal_opl3.cpp",
	"thirdparty/adlmidi/chips/opal/opal.c",
	"thirdparty/adlmidi/chips/dosbox/dbopl.cpp",
	"thirdparty/adlmidi/chips/nuked_opl3_v174.cpp",
	"thirdparty/adlmidi/chips/java_opl3.cpp",
	"thirdparty/adlmidi/chips/dosbox_opl3.cpp",
	"thirdparty/adlmidi/chips/nuked_opl3.cpp",
	"thirdparty/adlmidi/chips/nuked/nukedopl3_174.c",
	"thirdparty/adlmidi/chips/nuked/nukedopl3.c",
	"thirdparty/adlmidi/chips/ym3812_lle.cpp",
	"thirdparty/adlmidi/chips/ym3812_lle/nopl2.c",
	"thirdparty/adlmidi/chips/ym3812_lle/nuked_fmopl2.c",
	"thirdparty/adlmidi/chips/ymf262_lle.cpp",
	"thirdparty/adlmidi/chips/ymf262_lle/nopl3.c",
	"thirdparty/adlmidi/chips/ymf262_lle/nuked_fmopl3.c",
	"thirdparty/adlmidi/chips/esfmu_opl3.cpp",
	"thirdparty/adlmidi/chips/esfmu/esfm.c",
	"thirdparty/adlmidi/chips/esfmu/esfm_registers.c",
	"thirdparty/adlmidi/chips/mame_opl2.cpp",
	// # chips/mame/mame_fmopl.cpp  # Duplicate of ../oplsynth/fmopl.cpp
	"thirdparty/adlmidi/wopl/wopl_file.c",
	"thirdparty/adlmidi/chips/ymfm_opl2.cpp",
	"thirdparty/adlmidi/chips/ymfm_opl3.cpp",
	"thirdparty/adlmidi/chips/ymfm/ymfm_adpcm.cpp",
	"thirdparty/adlmidi/chips/ymfm/ymfm_misc.cpp",
	"thirdparty/adlmidi/chips/ymfm/ymfm_opl.cpp",
	"thirdparty/adlmidi/chips/ymfm/ymfm_pcm.cpp",
	"thirdparty/adlmidi/chips/ymfm/ymfm_ssg.cpp",
];

var adlmidiDefines = [
	"ADLMIDI_DISABLE_MIDI_SEQUENCER",
	"ADLMIDI_ENABLE_OPL2_LLE_EMULATOR",
	"ADLMIDI_ENABLE_OPL3_LLE_EMULATOR",
];

var fluidsynthFiles = [
	"thirdparty/fluidsynth/src/config.h",
	"thirdparty/fluidsynth/src/utils/fluid_conv.c",
	"thirdparty/fluidsynth/src/utils/fluid_conv.h",
	"thirdparty/fluidsynth/src/utils/fluid_hash.c",
	"thirdparty/fluidsynth/src/utils/fluid_hash.h",
	"thirdparty/fluidsynth/src/utils/fluid_list.c",
	"thirdparty/fluidsynth/src/utils/fluid_list.h",
	"thirdparty/fluidsynth/src/utils/fluid_ringbuffer.c",
	"thirdparty/fluidsynth/src/utils/fluid_ringbuffer.h",
	"thirdparty/fluidsynth/src/utils/fluid_settings.c",
	"thirdparty/fluidsynth/src/utils/fluid_settings.h",
	"thirdparty/fluidsynth/src/utils/fluidsynth_priv.h",
	"thirdparty/fluidsynth/src/utils/fluid_sys.c",
	"thirdparty/fluidsynth/src/utils/fluid_sys.h",
	"thirdparty/fluidsynth/src/sfloader/fluid_defsfont.c",
	"thirdparty/fluidsynth/src/sfloader/fluid_defsfont.h",
	"thirdparty/fluidsynth/src/sfloader/fluid_sfont.h",
	"thirdparty/fluidsynth/src/sfloader/fluid_sfont.c",
	"thirdparty/fluidsynth/src/sfloader/fluid_sffile.c",
	"thirdparty/fluidsynth/src/sfloader/fluid_sffile.h",
	"thirdparty/fluidsynth/src/sfloader/fluid_samplecache.c",
	"thirdparty/fluidsynth/src/sfloader/fluid_samplecache.h",
	"thirdparty/fluidsynth/src/rvoice/fluid_adsr_env.c",
	"thirdparty/fluidsynth/src/rvoice/fluid_adsr_env.h",
	"thirdparty/fluidsynth/src/rvoice/fluid_chorus.c",
	"thirdparty/fluidsynth/src/rvoice/fluid_chorus.h",
	"thirdparty/fluidsynth/src/rvoice/fluid_iir_filter.c",
	"thirdparty/fluidsynth/src/rvoice/fluid_iir_filter.h",
	"thirdparty/fluidsynth/src/rvoice/fluid_iir_filter_impl.cpp",
	"thirdparty/fluidsynth/src/rvoice/fluid_lfo.c",
	"thirdparty/fluidsynth/src/rvoice/fluid_lfo.h",
	"thirdparty/fluidsynth/src/rvoice/fluid_rvoice.h",
	"thirdparty/fluidsynth/src/rvoice/fluid_rvoice.c",
	"thirdparty/fluidsynth/src/rvoice/fluid_rvoice_dsp.cpp",
	"thirdparty/fluidsynth/src/rvoice/fluid_rvoice_event.h",
	"thirdparty/fluidsynth/src/rvoice/fluid_rvoice_event.c",
	"thirdparty/fluidsynth/src/rvoice/fluid_rvoice_mixer.h",
	"thirdparty/fluidsynth/src/rvoice/fluid_rvoice_mixer.c",
	"thirdparty/fluidsynth/src/rvoice/fluid_phase.h",
	"thirdparty/fluidsynth/src/rvoice/fluid_rev.c",
	"thirdparty/fluidsynth/src/rvoice/fluid_rev.h",
	"thirdparty/fluidsynth/src/synth/fluid_chan.c",
	"thirdparty/fluidsynth/src/synth/fluid_chan.h",
	"thirdparty/fluidsynth/src/synth/fluid_event.c",
	"thirdparty/fluidsynth/src/synth/fluid_event.h",
	"thirdparty/fluidsynth/src/synth/fluid_gen.c",
	"thirdparty/fluidsynth/src/synth/fluid_gen.h",
	"thirdparty/fluidsynth/src/synth/fluid_mod.c",
	"thirdparty/fluidsynth/src/synth/fluid_mod.h",
	"thirdparty/fluidsynth/src/synth/fluid_synth.c",
	"thirdparty/fluidsynth/src/synth/fluid_synth.h",
	"thirdparty/fluidsynth/src/synth/fluid_synth_monopoly.c",
	"thirdparty/fluidsynth/src/synth/fluid_tuning.c",
	"thirdparty/fluidsynth/src/synth/fluid_tuning.h",
	"thirdparty/fluidsynth/src/synth/fluid_voice.c",
	"thirdparty/fluidsynth/src/synth/fluid_voice.h",
	"thirdparty/fluidsynth/src/midi/fluid_midi.c",
	"thirdparty/fluidsynth/src/midi/fluid_midi.h",
	"thirdparty/fluidsynth/src/midi/fluid_midi_router.c",
	"thirdparty/fluidsynth/src/midi/fluid_midi_router.h",
	"thirdparty/fluidsynth/src/midi/fluid_seqbind.c",
	"thirdparty/fluidsynth/src/midi/fluid_seqbind_notes.cpp",
	"thirdparty/fluidsynth/src/midi/fluid_seq.c",
	"thirdparty/fluidsynth/src/midi/fluid_seq_queue.cpp",
	"thirdparty/fluidsynth/src/drivers/fluid_adriver.c",
	"thirdparty/fluidsynth/src/drivers/fluid_adriver.h",
	"thirdparty/fluidsynth/src/drivers/fluid_mdriver.c",
	"thirdparty/fluidsynth/src/drivers/fluid_mdriver.h",
	"thirdparty/fluidsynth/src/bindings/fluid_filerenderer.c",
	"thirdparty/fluidsynth/src/bindings/fluid_ladspa.c",
	"thirdparty/fluidsynth/src/bindings/fluid_ladspa.h",
    "thirdparty/fluidsynth/include/fluidsynth.h",
	"thirdparty/fluidsynth/include/fluidsynth/audio.h",
	"thirdparty/fluidsynth/include/fluidsynth/event.h",
	"thirdparty/fluidsynth/include/fluidsynth/gen.h",
	"thirdparty/fluidsynth/include/fluidsynth/ladspa.h",
	"thirdparty/fluidsynth/include/fluidsynth/log.h",
	"thirdparty/fluidsynth/include/fluidsynth/midi.h",
	"thirdparty/fluidsynth/include/fluidsynth/misc.h",
	"thirdparty/fluidsynth/include/fluidsynth/mod.h",
	"thirdparty/fluidsynth/include/fluidsynth/seq.h",
	"thirdparty/fluidsynth/include/fluidsynth/seqbind.h",
	"thirdparty/fluidsynth/include/fluidsynth/settings.h",
	"thirdparty/fluidsynth/include/fluidsynth/sfont.h",
	"thirdparty/fluidsynth/include/fluidsynth/shell.h",
	"thirdparty/fluidsynth/include/fluidsynth/synth.h",
	"thirdparty/fluidsynth/include/fluidsynth/types.h",
	"thirdparty/fluidsynth/include/fluidsynth/voice.h",
	"thirdparty/fluidsynth/include/fluidsynth/version.h",
];

var win32FluidsynthFiles = [
	"thirdparty/fluidsynth/src/utils/win32_glibstubs.c",
	"thirdparty/fluidsynth/src/utils/win32_glibstubs.h",
];

var fluidsynthIncludePaths = [
	"thirdparty/fluidsynth/include",
	"thirdparty/fluidsynth/src",
	"thirdparty/fluidsynth/src/drivers",
	"thirdparty/fluidsynth/src/synth",
	"thirdparty/fluidsynth/src/rvoice",
	"thirdparty/fluidsynth/src/midi",
	"thirdparty/fluidsynth/src/utils",
	"thirdparty/fluidsynth/src/sfloader",
	"thirdparty/fluidsynth/src/bindings",
];

var libxmpFiles = [
	"thirdparty/libxmp/src/virtual.c",
	"thirdparty/libxmp/src/format.c",
	"thirdparty/libxmp/src/period.c",
	"thirdparty/libxmp/src/player.c",
	"thirdparty/libxmp/src/read_event.c",
	"thirdparty/libxmp/src/dataio.c",
	"thirdparty/libxmp/src/misc.c",
	"thirdparty/libxmp/src/mkstemp.c",
	"thirdparty/libxmp/src/md5.c",
	"thirdparty/libxmp/src/lfo.c",
	"thirdparty/libxmp/src/scan.c",
	"thirdparty/libxmp/src/control.c",
	"thirdparty/libxmp/src/far_extras.c",
	"thirdparty/libxmp/src/med_extras.c",
	"thirdparty/libxmp/src/filter.c",
	"thirdparty/libxmp/src/effects.c",
	"thirdparty/libxmp/src/mixer.c",
	"thirdparty/libxmp/src/mix_all.c",
	"thirdparty/libxmp/src/load_helpers.c",
	"thirdparty/libxmp/src/load.c",
	"thirdparty/libxmp/src/hio.c",
	"thirdparty/libxmp/src/hmn_extras.c",
	"thirdparty/libxmp/src/extras.c",
	"thirdparty/libxmp/src/smix.c",
	"thirdparty/libxmp/src/filetype.c",
	"thirdparty/libxmp/src/memio.c",
	"thirdparty/libxmp/src/tempfile.c",
	"thirdparty/libxmp/src/mix_paula.c",
	"thirdparty/libxmp/src/flow.c",
	"thirdparty/libxmp/src/rng.c",
	"thirdparty/libxmp/src/win32.c",
	"thirdparty/libxmp/src/loaders/common.c",
	"thirdparty/libxmp/src/loaders/iff.c",
	"thirdparty/libxmp/src/loaders/itsex.c",
	"thirdparty/libxmp/src/loaders/lzw.c",
	"thirdparty/libxmp/src/loaders/voltable.c",
	"thirdparty/libxmp/src/loaders/sample.c",
	"thirdparty/libxmp/src/loaders/vorbis.c",
	"thirdparty/libxmp/src/loaders/xm_load.c",
	"thirdparty/libxmp/src/loaders/mod_load.c",
	"thirdparty/libxmp/src/loaders/s3m_load.c",
	"thirdparty/libxmp/src/loaders/stm_load.c",
	"thirdparty/libxmp/src/loaders/669_load.c",
	"thirdparty/libxmp/src/loaders/far_load.c",
	"thirdparty/libxmp/src/loaders/mtm_load.c",
	"thirdparty/libxmp/src/loaders/ptm_load.c",
	"thirdparty/libxmp/src/loaders/okt_load.c",
	"thirdparty/libxmp/src/loaders/ult_load.c",
	"thirdparty/libxmp/src/loaders/mdl_load.c",
	"thirdparty/libxmp/src/loaders/it_load.c",
	"thirdparty/libxmp/src/loaders/stx_load.c",
	"thirdparty/libxmp/src/loaders/pt3_load.c",
	"thirdparty/libxmp/src/loaders/sfx_load.c",
	"thirdparty/libxmp/src/loaders/flt_load.c",
	"thirdparty/libxmp/src/loaders/st_load.c",
	"thirdparty/libxmp/src/loaders/emod_load.c",
	"thirdparty/libxmp/src/loaders/imf_load.c",
	"thirdparty/libxmp/src/loaders/digi_load.c",
	"thirdparty/libxmp/src/loaders/fnk_load.c",
	"thirdparty/libxmp/src/loaders/ice_load.c",
	"thirdparty/libxmp/src/loaders/liq_load.c",
	"thirdparty/libxmp/src/loaders/ims_load.c",
	"thirdparty/libxmp/src/loaders/masi_load.c",
	"thirdparty/libxmp/src/loaders/masi16_load.c",
	"thirdparty/libxmp/src/loaders/amf_load.c",
	"thirdparty/libxmp/src/loaders/stim_load.c",
	"thirdparty/libxmp/src/loaders/mmd_common.c",
	"thirdparty/libxmp/src/loaders/mmd1_load.c",
	"thirdparty/libxmp/src/loaders/mmd3_load.c",
	"thirdparty/libxmp/src/loaders/rtm_load.c",
	"thirdparty/libxmp/src/loaders/dt_load.c",
	"thirdparty/libxmp/src/loaders/no_load.c",
	"thirdparty/libxmp/src/loaders/arch_load.c",
	"thirdparty/libxmp/src/loaders/sym_load.c",
	"thirdparty/libxmp/src/loaders/med2_load.c",
	"thirdparty/libxmp/src/loaders/med3_load.c",
	"thirdparty/libxmp/src/loaders/med4_load.c",
	"thirdparty/libxmp/src/loaders/dbm_load.c",
	"thirdparty/libxmp/src/loaders/umx_load.c",
	"thirdparty/libxmp/src/loaders/gdm_load.c",
	"thirdparty/libxmp/src/loaders/pw_load.c",
	"thirdparty/libxmp/src/loaders/gal5_load.c",
	"thirdparty/libxmp/src/loaders/gal4_load.c",
	"thirdparty/libxmp/src/loaders/mfp_load.c",
	"thirdparty/libxmp/src/loaders/asylum_load.c",
	"thirdparty/libxmp/src/loaders/muse_load.c",
	"thirdparty/libxmp/src/loaders/hmn_load.c",
	"thirdparty/libxmp/src/loaders/mgt_load.c",
	"thirdparty/libxmp/src/loaders/chip_load.c",
	"thirdparty/libxmp/src/loaders/abk_load.c",
	"thirdparty/libxmp/src/loaders/coco_load.c",
	"thirdparty/libxmp/src/loaders/xmf_load.c",
]

var libxmpDefines = [
	"HAVE_POWF",
	"LIBXMP_STATIC",
	"LIBXMP_NO_PROWIZARD",
	"LIBXMP_NO_DEPACKERS",
];

var unixLibxmpDefines = [
	"HAVE_DIRENT",
	"HAVE_UNISTD",
];

var minizFiles = [
	"thirdparty/miniz/miniz.c",
	"thirdparty/miniz/miniz.h",
];

var minizDefines = [
	"MINIZ_NO_STDIO",
];

var oplsynthFiles = [
	"thirdparty/oplsynth/fmopl.cpp",
	"thirdparty/oplsynth/musicblock.cpp",
	"thirdparty/oplsynth/nukedopl3.cpp",
	"thirdparty/oplsynth/opl_mus_player.cpp",
	"thirdparty/oplsynth/OPL3.cpp",
	"thirdparty/oplsynth/oplio.cpp",
	"thirdparty/oplsynth/dosbox/opl.cpp",
];

var oplsynthIncludePaths = [
	"thirdparty/oplsynth",
	"thirdparty/oplsynth/oplsynth",
];

var opnmidiFiles = [
	"thirdparty/opnmidi/opnmidi_load.cpp",
	"thirdparty/opnmidi/opnmidi_private.cpp",
	"thirdparty/opnmidi/opnmidi.cpp",
	"thirdparty/opnmidi/opnmidi_midiplay.cpp",
	"thirdparty/opnmidi/opnmidi_opn2.cpp",
	"thirdparty/opnmidi/chips/np2/fmgen_fmgen.cpp",
	"thirdparty/opnmidi/chips/np2/fmgen_opna.cpp",
	"thirdparty/opnmidi/chips/np2/fmgen_fmtimer.cpp",
	"thirdparty/opnmidi/chips/np2/fmgen_file.cpp",
	"thirdparty/opnmidi/chips/np2/fmgen_psg.cpp",
	"thirdparty/opnmidi/chips/mame_opn2.cpp",
	"thirdparty/opnmidi/chips/gens_opn2.cpp",
	"thirdparty/opnmidi/chips/mame_opna.cpp",
	"thirdparty/opnmidi/chips/np2_opna.cpp",
	"thirdparty/opnmidi/chips/mamefm/ymdeltat.cpp",
	"thirdparty/opnmidi/chips/mamefm/resampler.cpp",
	"thirdparty/opnmidi/chips/mamefm/fm.cpp",
	"thirdparty/opnmidi/chips/nuked_opn2.cpp",
	"thirdparty/opnmidi/chips/gens/Ym2612.cpp",
	"thirdparty/opnmidi/chips/nuked/ym3438.c",
	"thirdparty/opnmidi/chips/mamefm/emu2149.c",
	"thirdparty/opnmidi/chips/mame/mame_ym2612fm.c",
	"thirdparty/opnmidi/chips/ym2612_lle.cpp",
	"thirdparty/opnmidi/chips/nuked_lle/nopn2.c",
	"thirdparty/opnmidi/chips/nuked_lle/fmopna_2612.c",
	"thirdparty/opnmidi/chips/ymf276_lle.cpp",
	"thirdparty/opnmidi/chips/nuked_lle/nopn2f.c",
	"thirdparty/opnmidi/chips/nuked_lle/fmopn2.c",
	"thirdparty/opnmidi/wopn/wopn_file.c",
	"thirdparty/opnmidi/chips/ymfm_opn2.cpp",
	"thirdparty/opnmidi/chips/ymfm_opna.cpp",
	"thirdparty/opnmidi/chips/ymfm/ymfm_opn.cpp",
	// Duplicates at the libADLMIDI
	//"thirdparty/opnmidi/chips/ymfm/ymfm_misc.cpp",
	//"thirdparty/opnmidi/chips/ymfm/ymfm_pcm.cpp",
	//"thirdparty/opnmidi/chips/ymfm/ymfm_adpcm.cpp",
	//"thirdparty/opnmidi/chips/ymfm/ymfm_ssg.cpp",
];

var opnmidiDefines = [
	"OPNMIDI_DISABLE_YMFM_EMULATOR",
	"OPNMIDI_DISABLE_MIDI_SEQUENCER",
	"OPNMIDI_ENABLE_OPN2_LLE_EMULATOR",
];

var timidityFiles = [
	"thirdparty/timidity/common.cpp",
	"thirdparty/timidity/instrum.cpp",
	"thirdparty/timidity/instrum_dls.cpp",
	"thirdparty/timidity/instrum_font.cpp",
	"thirdparty/timidity/instrum_sf2.cpp",
	"thirdparty/timidity/mix.cpp",
	"thirdparty/timidity/playmidi.cpp",
	"thirdparty/timidity/resample.cpp",
	"thirdparty/timidity/timidity.cpp",
];

var timidityIncludePaths = [
	"thirdparty/timidity",
	"thirdparty/timidity/timidity",
];

var timidityplusFiles = [
	"thirdparty/timidityplus/fft4g.cpp",
	"thirdparty/timidityplus/reverb.cpp",
	"thirdparty/timidityplus/common.cpp",
	"thirdparty/timidityplus/configfile.cpp",
	"thirdparty/timidityplus/effect.cpp",
	"thirdparty/timidityplus/filter.cpp",
	"thirdparty/timidityplus/freq.cpp",
	"thirdparty/timidityplus/instrum.cpp",
	"thirdparty/timidityplus/mblock.cpp",
	"thirdparty/timidityplus/mix.cpp",
	"thirdparty/timidityplus/playmidi.cpp",
	"thirdparty/timidityplus/quantity.cpp",
	"thirdparty/timidityplus/readmidic.cpp",
	"thirdparty/timidityplus/recache.cpp",
	"thirdparty/timidityplus/resample.cpp",
	"thirdparty/timidityplus/sbkconv.cpp",
	"thirdparty/timidityplus/sffile.cpp",
	"thirdparty/timidityplus/sfitem.cpp",
	"thirdparty/timidityplus/smplfile.cpp",
	"thirdparty/timidityplus/sndfont.cpp",
	"thirdparty/timidityplus/tables.cpp",
];

var timidityplusIncludePaths = [
	"thirdparty/timidityplus",
	"thirdparty/timidityplus/timiditypp",
];

var wildmidiFiles = [
	"thirdparty/wildmidi/file_io.cpp",
	"thirdparty/wildmidi/gus_pat.cpp",
	"thirdparty/wildmidi/reverb.cpp",
	"thirdparty/wildmidi/wildmidi_lib.cpp",
	"thirdparty/wildmidi/wm_error.cpp",
];

var wildmidiIncludePaths = [
	"thirdparty/wildmidi",
	"thirdparty/wildmidi/wildmidi",
];

var gmeFiles = [
	"thirdparty/game-music-emu/gme/Blip_Buffer.cpp",
	"thirdparty/game-music-emu/gme/Classic_Emu.cpp",
	"thirdparty/game-music-emu/gme/Data_Reader.cpp",
	"thirdparty/game-music-emu/gme/Dual_Resampler.cpp",
	"thirdparty/game-music-emu/gme/Effects_Buffer.cpp",
	"thirdparty/game-music-emu/gme/Fir_Resampler.cpp",
	"thirdparty/game-music-emu/gme/gme.cpp",
	"thirdparty/game-music-emu/gme/gme.h",
	"thirdparty/game-music-emu/gme/Gme_File.cpp",
	"thirdparty/game-music-emu/gme/M3u_Playlist.cpp",
	"thirdparty/game-music-emu/gme/Multi_Buffer.cpp",
	"thirdparty/game-music-emu/gme/Music_Emu.cpp",
	"thirdparty/game-music-emu/gme/Ay_Apu.cpp",
	"thirdparty/game-music-emu/gme/Sms_Apu.cpp",
	"thirdparty/game-music-emu/gme/Ay_Cpu.cpp",
	"thirdparty/game-music-emu/gme/Ay_Emu.cpp",
	"thirdparty/game-music-emu/gme/Gb_Apu.cpp",
	"thirdparty/game-music-emu/gme/Gb_Cpu.cpp",
	"thirdparty/game-music-emu/gme/Gb_Oscs.cpp",
	"thirdparty/game-music-emu/gme/Gbs_Emu.cpp",
	"thirdparty/game-music-emu/gme/Gym_Emu.cpp",
	"thirdparty/game-music-emu/gme/Hes_Apu.cpp",
	"thirdparty/game-music-emu/gme/Hes_Cpu.cpp",
	"thirdparty/game-music-emu/gme/Hes_Emu.cpp",
	"thirdparty/game-music-emu/gme/Kss_Cpu.cpp",
	"thirdparty/game-music-emu/gme/Kss_Emu.cpp",
	"thirdparty/game-music-emu/gme/Kss_Scc_Apu.cpp",
	"thirdparty/game-music-emu/gme/Nes_Apu.cpp",
	"thirdparty/game-music-emu/gme/Nes_Apu.h",
	"thirdparty/game-music-emu/gme/Nes_Cpu.cpp",
	"thirdparty/game-music-emu/gme/Nes_Cpu.h",
	"thirdparty/game-music-emu/gme/Nes_Fme7_Apu.cpp",
	"thirdparty/game-music-emu/gme/Nes_Fme7_Apu.h",
	"thirdparty/game-music-emu/gme/Nes_Namco_Apu.cpp",
	"thirdparty/game-music-emu/gme/Nes_Namco_Apu.h",
	"thirdparty/game-music-emu/gme/Nes_Oscs.cpp",
	"thirdparty/game-music-emu/gme/Nes_Oscs.h",
	"thirdparty/game-music-emu/gme/Nes_Vrc6_Apu.cpp",
	"thirdparty/game-music-emu/gme/Nes_Vrc6_Apu.h",
	"thirdparty/game-music-emu/gme/Nes_Fds_Apu.cpp",
	"thirdparty/game-music-emu/gme/Nes_Fds_Apu.h",
	"thirdparty/game-music-emu/gme/Nes_Vrc7_Apu.cpp",
	"thirdparty/game-music-emu/gme/Nes_Vrc7_Apu.h",
	"thirdparty/game-music-emu/gme/ext/emu2413.c",
	"thirdparty/game-music-emu/gme/ext/emu2413.h",
	"thirdparty/game-music-emu/gme/ext/panning.c",
	"thirdparty/game-music-emu/gme/ext/panning.h",
	"thirdparty/game-music-emu/gme/ext/emutypes.h",
	"thirdparty/game-music-emu/gme/ext/2413tone.h",
	"thirdparty/game-music-emu/gme/ext/vrc7tone.h",
	"thirdparty/game-music-emu/gme/Nsf_Emu.cpp",
	"thirdparty/game-music-emu/gme/Nsf_Emu.h",
	"thirdparty/game-music-emu/gme/Nsfe_Emu.cpp",
	"thirdparty/game-music-emu/gme/Sap_Apu.cpp",
	"thirdparty/game-music-emu/gme/Sap_Cpu.cpp",
	"thirdparty/game-music-emu/gme/Sap_Emu.cpp",
	"thirdparty/game-music-emu/gme/Snes_Spc.cpp",
	"thirdparty/game-music-emu/gme/Spc_Cpu.cpp",
	"thirdparty/game-music-emu/gme/Spc_Dsp.cpp",
	"thirdparty/game-music-emu/gme/Spc_Emu.cpp",
	"thirdparty/game-music-emu/gme/Spc_Filter.cpp",
	"thirdparty/game-music-emu/gme/Vgm_Emu.cpp",
	"thirdparty/game-music-emu/gme/Vgm_Emu_Impl.cpp",
	"thirdparty/game-music-emu/gme/Ym2413_Emu.cpp",
	// "thirdparty/game-music-emu/gme/Ym2612_Nuked.cpp", // Nuked OPN2 emulator
	"thirdparty/game-music-emu/gme/Ym2612_MAME.cpp", // MAME YM2612 emulator
	// "thirdparty/game-music-emu/gme/Ym2612_GENS.cpp", // GENS 2.10 emulator
];

var gmeDefines = [
	// "VGM_YM2612_NUKED", // Nuked OPN2 emulator
	"VGM_YM2612_MAME", // MAME YM2612 emulator
	// "VGM_YM2612_GENS", // GENS 2.10 emulator
];

var gmeIncludePaths = [
	"thirdparty/game-music-emu",
	"thirdparty/game-music-emu/gme",
];

var surrealmusic = Target.addDynamicLibrary("SurrealMusic");
surrealmusic.addFiles(musicFiles);
surrealmusic.addFiles(musicIncludes);
surrealmusic.addIncludePaths(includePaths);
surrealmusic.addLinkLibraries(["dumb", "adlmidi", "fluidsynth", "xmp", "miniz", "oplsynth", "opnmidi", "timidity", "timidityplus", "wildmidi", "gme"]);

var dumb = Target.addStaticLibrary("dumb");
dumb.addFiles(dumbFiles);
dumb.addIncludePaths(dumbIncludePaths);

var adlmidi = Target.addStaticLibrary("adlmidi");
adlmidi.addFiles(adlmidiFiles);
adlmidi.addDefines(adlmidiDefines);
adlmidi.addIncludePaths(includePaths);

var fluidsynth = Target.addStaticLibrary("fluidsynth");
fluidsynth.addFiles(fluidsynthFiles);
fluidsynth.addIncludePaths(fluidsynthIncludePaths);

var xmp = Target.addStaticLibrary("xmp");
xmp.addFiles(libxmpFiles);
xmp.addDefines(libxmpDefines);
xmp.addIncludePaths(includePaths);

var miniz = Target.addStaticLibrary("miniz");
miniz.addFiles(minizFiles);
miniz.addFiles(minizDefines);
miniz.addIncludePaths(includePaths);

var oplsynth = Target.addStaticLibrary("oplsynth");
oplsynth.addFiles(oplsynthFiles);
oplsynth.addIncludePaths(oplsynthIncludePaths);

var opnmidi = Target.addStaticLibrary("opnmidi");
opnmidi.addFiles(opnmidiFiles);
opnmidi.addDefines(opnmidiDefines);
opnmidi.addIncludePaths(includePaths);

var timidity = Target.addStaticLibrary("timidity");
timidity.addFiles(timidityFiles);
timidity.addIncludePaths(timidityIncludePaths);

var timidityplus = Target.addStaticLibrary("timidityplus");
timidityplus.addFiles(timidityplusFiles);
timidityplus.addIncludePaths(timidityplusIncludePaths);

var wildmidi = Target.addStaticLibrary("wildmidi");
wildmidi.addFiles(wildmidiFiles);
wildmidi.addIncludePaths(wildmidiIncludePaths);

var gme = Target.addStaticLibrary("gme");
gme.addFiles(gmeFiles);
gme.addIncludePaths(gmeIncludePaths);
gme.addDefines(gmeDefines);

var allTargets = [surrealmusic, dumb, adlmidi, fluidsynth, xmp, miniz, oplsynth, opnmidi, timidity, timidityplus, wildmidi, gme];

if (Environment.isWindows()) {
	surrealmusic.addFiles(win32MusicFiles);
	surrealmusic.addLinkLibraries(["Winmm.lib"]);
	fluidsynth.addFiles(win32FluidsynthFiles);
	allTargets.forEach(lib => {
		lib.addDefines([
			"WIN32",
			"UNICODE",
			"_UNICODE",
			"WINVER=0x0A00", // Windows 10
			"_WIN32_WINNT=0x0A00",
			"_CRT_SECURE_NO_WARNINGS",
		]);
		lib.addCompileOptions(["/wd4996", "/wd4267", "/wd4244", "/wd4101", "/wd4068", "/wd4305", "/wd5287", "/wd4703", "/wd5055"]);
	});
}
else if (Environment.isApple()) {
	surrealmusic.addFiles(appleMusicFiles);
	allTargets.forEach(lib => {
		lib.addDefines(["UNIX", "_UNIX"]);
	});
	xmp.addDefines(unixLibxmpDefines);
}
else if (Environment.isUnix()) {
	allTargets.forEach(lib => {
		lib.addDefines(["UNIX", "_UNIX"]);
	});
	xmp.addDefines(unixLibxmpDefines);
}

var win32Artifacts = [
	{ src: Directory.buildPath("Release/bin/SurrealMusic.dll"), dest: "Release/SurrealMusic.dll" },
	{ src: Directory.buildPath("Release/bin/SurrealMusic.lib"), dest: "Release/SurrealMusic.lib" },
	{ src: Directory.buildPath("Release/bin/SurrealMusic.pdb"), dest: "Release/SurrealMusic.pdb" },
	{ src: Directory.buildPath("Debug/bin/SurrealMusic.dll"), dest: "Debug/SurrealMusic.dll" },
	{ src: Directory.buildPath("Debug/bin/SurrealMusic.lib"), dest: "Debug/SurrealMusic.lib" },
	{ src: Directory.buildPath("Debug/bin/SurrealMusic.pdb"), dest: "Debug/SurrealMusic.pdb" },
];

var linuxArtifacts = [
	{ src: Directory.buildPath("Release/bin/SurrealMusic.a"), dest: "Release/SurrealMusic.so" },
	{ src: Directory.buildPath("Debug/bin/SurrealMusic.a"), dest: "Debug/SurrealMusic.so" },
];

var pkg = PackageInstaller.add("SurrealMusic");
pkg.addIncludePaths(["include"]);
pkg.addLinkLibraries(["SurrealMusic"]);
pkg.addLibraryPaths(["Debug"], { configuration: "Debug" });
pkg.addLibraryPaths(["Release"], { configuration: "Release" });
if (Environment.isWindows()) {
	pkg.addFiles(win32Artifacts);
}
else {
	pkg.addFiles(linuxArtifacts);
}
pkg.addFiles(musicIncludes);
