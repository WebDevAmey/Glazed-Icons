<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/pinwheel-bloom.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
