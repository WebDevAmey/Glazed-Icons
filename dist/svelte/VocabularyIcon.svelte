<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/vocabulary.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
