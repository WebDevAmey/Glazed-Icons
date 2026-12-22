<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/glass-cocktail.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
