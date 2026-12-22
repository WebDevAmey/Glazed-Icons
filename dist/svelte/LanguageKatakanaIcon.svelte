<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/language-katakana.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
