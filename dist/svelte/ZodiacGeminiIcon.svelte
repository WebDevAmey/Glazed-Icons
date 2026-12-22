<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/zodiac-gemini.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
