<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/language-hiragana.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
