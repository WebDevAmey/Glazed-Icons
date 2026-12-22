<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/coupon.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
