<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/credit-card.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
