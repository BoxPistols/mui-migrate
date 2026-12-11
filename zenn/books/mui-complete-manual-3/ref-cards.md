---
title: "部品：Card・Paper（1/2）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Card](https://mui.com/material-ui/react-card/)
- [Paper](https://mui.com/material-ui/react-paper/)
- [Card API](https://mui.com/material-ui/api/card/)
- [CardActionArea API](https://mui.com/material-ui/api/card-action-area/)
- [CardActions API](https://mui.com/material-ui/api/card-actions/)
- [CardContent API](https://mui.com/material-ui/api/card-content/)
- [CardHeader API](https://mui.com/material-ui/api/card-header/)
- [CardMedia API](https://mui.com/material-ui/api/card-media/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# カード（Card）

カードは、1つの主題についての内容と操作をまとめて持ちます。

:::message
【この本の注釈】このページの要点
- カードは`Card`を土台に、`CardContent`・`CardHeader`・`CardMedia`・`CardActions`・`CardActionArea`を組み合わせて作ります
- 枠線のカードは`variant="outlined"`で作ります
- カードの面全体で主となる操作を受けるには、内容を`CardActionArea`で包みます
- 動画やレスポンシブな画像を出すときは、`CardMedia`の`component` propを使います
:::

## はじめに（Introduction）

カードは、1つの話題についての内容と操作を表示する面です。Material UIのCardコンポーネントには、さまざまな使い方に対応するための補助のコンポーネントがいくつかあります。

- Card：関連するコンポーネントをまとめる、面の階層のコンテナー。
- Card Content：Cardの内容のラッパー。
- Card Header：Cardの見出しのための、任意で使うラッパー。
- Card Media：画像や動画などを表示するための、任意で使うコンテナー。
- Card Actions：ボタンの組をまとめる、任意で使うラッパー。
- Card Action Area：Cardの指定した範囲を利用者が操作できるようにする、任意で使うラッパー。

デモ「BasicCard」（[公式サイトで動きを見る](https://mui.com/material-ui/react-card/#introduction)）

![デモ「BasicCard」の画面](/images/mui-complete-manual/components/cards/BasicCard.png =700x)

```tsx:BasicCard.tsx
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const bull = (
  <Box
    component="span"
    sx={{ display: 'inline-block', mx: '2px', transform: 'scale(0.8)' }}
  >
    •
  </Box>
);

export default function BasicCard() {
  return (
    <Card sx={{ minWidth: 275 }}>
      <CardContent>
        <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
          Word of the Day
        </Typography>
        <Typography variant="h5" component="div">
          be{bull}nev{bull}o{bull}lent
        </Typography>
        <Typography sx={{ color: 'text.secondary', mb: 1.5 }}>adjective</Typography>
        <Typography variant="body2">
          well meaning and kindly.
          <br />
          {'"a benevolent smile"'}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
  );
}
```

## 基本（Basics）

```jsx
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
```

:::message
カードは複数の操作、UIのコントロール、あふれた項目のメニューを持てますが、控えめに使ってください。カードは、より複雑で詳しい情報への入り口として使うものです。
:::

### 枠線のカード（Outlined Card）

枠線のカードをレンダーするには、`variant="outlined"`を設定します。

デモ「OutlinedCard」（[公式サイトで動きを見る](https://mui.com/material-ui/react-card/#outlined-card)）

![デモ「OutlinedCard」の画面](/images/mui-complete-manual/components/cards/OutlinedCard.png =700x)

```tsx
<Card variant="outlined">{card}</Card>
```

:::details OutlinedCard.tsx（コードの全体、46行）
```tsx:OutlinedCard.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const bull = (
  <Box
    component="span"
    sx={{ display: 'inline-block', mx: '2px', transform: 'scale(0.8)' }}
  >
    •
  </Box>
);

const card = (
  <React.Fragment>
    <CardContent>
      <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
        Word of the Day
      </Typography>
      <Typography variant="h5" component="div">
        be{bull}nev{bull}o{bull}lent
      </Typography>
      <Typography sx={{ color: 'text.secondary', mb: 1.5 }}>adjective</Typography>
      <Typography variant="body2">
        well meaning and kindly.
        <br />
        {'"a benevolent smile"'}
      </Typography>
    </CardContent>
    <CardActions>
      <Button size="small">Learn More</Button>
    </CardActions>
  </React.Fragment>
);

export default function OutlinedCard() {
  return (
    <Box sx={{ minWidth: 275 }}>
      <Card variant="outlined">{card}</Card>
    </Box>
  );
}
```
:::

## 複雑な操作（Complex Interaction）

デスクトップでは、カードの内容を広げられます（下向きの山形の印をクリックすると、レシピが表示されます）。

デモ「RecipeReviewCard」（[公式サイトで動きを見る](https://mui.com/material-ui/react-card/#complex-interaction)）

![デモ「RecipeReviewCard」の画面](/images/mui-complete-manual/components/cards/RecipeReviewCard.png =700x)

:::details RecipeReviewCard.tsx（コード、130行）
```tsx:RecipeReviewCard.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Collapse from '@mui/material/Collapse';
import Avatar from '@mui/material/Avatar';
import type { IconButtonProps } from '@mui/material/IconButton';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { red } from '@mui/material/colors';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShareIcon from '@mui/icons-material/Share';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MoreVertIcon from '@mui/icons-material/MoreVert';

interface ExpandMoreProps extends IconButtonProps {
  expand: boolean;
}

const ExpandMore = styled((props: ExpandMoreProps) => {
  const { expand, ...other } = props;
  return <IconButton {...other} />;
})(({ theme }) => ({
  marginLeft: 'auto',
  transition: theme.transitions.create('transform', {
    duration: theme.transitions.duration.shortest,
  }),
  variants: [
    {
      props: ({ expand }) => !expand,
      style: {
        transform: 'rotate(0deg)',
      },
    },
    {
      props: ({ expand }) => !!expand,
      style: {
        transform: 'rotate(180deg)',
      },
    },
  ],
}));

export default function RecipeReviewCard() {
  const [expanded, setExpanded] = React.useState(false);

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: red[500] }} aria-label="recipe">
            R
          </Avatar>
        }
        action={
          <IconButton aria-label="settings">
            <MoreVertIcon />
          </IconButton>
        }
        title="Shrimp and Chorizo Paella"
        subheader="September 14, 2016"
      />
      <CardMedia
        component="img"
        height="194"
        image="/static/images/cards/paella.jpg"
        alt="Paella dish"
      />
      <CardContent>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          This impressive paella is a perfect party dish and a fun meal to cook
          together with your guests. Add 1 cup of frozen peas along with the mussels,
          if you like.
        </Typography>
      </CardContent>
      <CardActions disableSpacing>
        <IconButton aria-label="add to favorites">
          <FavoriteIcon />
        </IconButton>
        <IconButton aria-label="share">
          <ShareIcon />
        </IconButton>
        <ExpandMore
          expand={expanded}
          onClick={handleExpandClick}
          aria-expanded={expanded}
          aria-label="show more"
        >
          <ExpandMoreIcon />
        </ExpandMore>
      </CardActions>
      <Collapse in={expanded} timeout="auto" unmountOnExit>
        <CardContent>
          <Typography sx={{ marginBottom: 2 }}>Method:</Typography>
          <Typography sx={{ marginBottom: 2 }}>
            Heat 1/2 cup of the broth in a pot until simmering, add saffron and set
            aside for 10 minutes.
          </Typography>
          <Typography sx={{ marginBottom: 2 }}>
            Heat oil in a (14- to 16-inch) paella pan or a large, deep skillet over
            medium-high heat. Add chicken, shrimp and chorizo, and cook, stirring
            occasionally until lightly browned, 6 to 8 minutes. Transfer shrimp to a
            large plate and set aside, leaving chicken and chorizo in the pan. Add
            pimentón, bay leaves, garlic, tomatoes, onion, salt and pepper, and cook,
            stirring often until thickened and fragrant, about 10 minutes. Add
            saffron broth and remaining 4 1/2 cups chicken broth; bring to a boil.
          </Typography>
          <Typography sx={{ marginBottom: 2 }}>
            Add rice and stir very gently to distribute. Top with artichokes and
            peppers, and cook without stirring, until most of the liquid is absorbed,
            15 to 18 minutes. Reduce heat to medium-low, add reserved shrimp and
            mussels, tucking them down into the rice, and cook again without
            stirring, until mussels have opened and rice is just tender, 5 to 7
            minutes more. (Discard any mussels that don&apos;t open.)
          </Typography>
          <Typography>
            Set aside off of the heat to let rest for 10 minutes, and then serve.
          </Typography>
        </CardContent>
      </Collapse>
    </Card>
  );
}
```
:::

## メディア（Media）

画像を使って内容を補強するカードの例です。

デモ「MediaCard」（[公式サイトで動きを見る](https://mui.com/material-ui/react-card/#media)）

![デモ「MediaCard」の画面](/images/mui-complete-manual/components/cards/MediaCard.png =700x)

```tsx:MediaCard.tsx
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

export default function MediaCard() {
  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image="/static/images/cards/contemplative-reptile.jpg"
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Lizard
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Lizards are a widespread group of squamate reptiles, with over 6,000
          species, ranging across all continents except Antarctica
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
  );
}
```

既定では、メディアを表示するのに`<div>`要素と「背景画像」の組み合わせを使います。この方法は、場合によっては不都合があります。たとえば、動画やレスポンシブな画像を表示したい場合です。このような場合は、`component` propを使います。

デモ「ImgMediaCard」（[公式サイトで動きを見る](https://mui.com/material-ui/react-card/#media)）

![デモ「ImgMediaCard」の画面](/images/mui-complete-manual/components/cards/ImgMediaCard.png =700x)

```tsx:ImgMediaCard.tsx
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

export default function ImgMediaCard() {
  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        alt="green iguana"
        height="140"
        image="/static/images/cards/contemplative-reptile.jpg"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Lizard
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Lizards are a widespread group of squamate reptiles, with over 6,000
          species, ranging across all continents except Antarctica
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
  );
}
```

:::message
【この本の注釈】補足：`CardMedia`は、`component`に`img`・`picture`・`video`・`audio`・`iframe`のいずれかを渡すと、`image`の値を背景画像ではなく`src`属性に渡します（根拠：MUI v9.6.0のCardMediaの実装）。
:::

## 主となる操作（Primary action）

カードでは、面全体を操作して主となる操作を起こせるようにすることがよくあります。主となる操作には、内容を広げる、別の画面へのリンク、そのほかの動作があります。カードの操作の範囲は、内容を`CardActionArea`コンポーネントで包んで指定します。

デモ「ActionAreaCard」（[公式サイトで動きを見る](https://mui.com/material-ui/react-card/#primary-action)）

![デモ「ActionAreaCard」の画面](/images/mui-complete-manual/components/cards/ActionAreaCard.png =700x)

```tsx:ActionAreaCard.tsx
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';

export default function ActionAreaCard() {
  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image="/static/images/cards/contemplative-reptile.jpg"
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Lizard
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Lizards are a widespread group of squamate reptiles, with over 6,000
            species, ranging across all continents except Antarctica
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
```

カードは、補助の操作を持つこともできます。補助の操作は、イベントが重ならないよう、主となる操作の範囲から離して置きます。

デモ「MultiActionAreaCard」（[公式サイトで動きを見る](https://mui.com/material-ui/react-card/#primary-action)）

![デモ「MultiActionAreaCard」の画面](/images/mui-complete-manual/components/cards/MultiActionAreaCard.png =700x)

```tsx:MultiActionAreaCard.tsx
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';

export default function MultiActionAreaCard() {
  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image="/static/images/cards/contemplative-reptile.jpg"
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Lizard
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Lizards are a widespread group of squamate reptiles, with over 6,000
            species, ranging across all continents except Antarctica
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardActions>
        <Button size="small" color="primary">
          Share
        </Button>
      </CardActions>
    </Card>
  );
}
```

## UIのコントロール（UI Controls）

カードの中の補助の操作は、アイコン、文字、UIのコントロールではっきりと示し、通常はカードの下のほうに置きます。

メディアを操作するカードの例です。

デモ「MediaControlCard」（[公式サイトで動きを見る](https://mui.com/material-ui/react-card/#ui-controls)）

![デモ「MediaControlCard」の画面](/images/mui-complete-manual/components/cards/MediaControlCard.png =700x)

```tsx:MediaControlCard.tsx
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import SkipPreviousIcon from '@mui/icons-material/SkipPrevious';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import SkipNextIcon from '@mui/icons-material/SkipNext';

export default function MediaControlCard() {
  const theme = useTheme();

  return (
    <Card sx={{ display: 'flex' }}>
      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
        <CardContent sx={{ flex: '1 0 auto' }}>
          <Typography component="div" variant="h5">
            Live From Space
          </Typography>
          <Typography
            variant="subtitle1"
            component="div"
            sx={{ color: 'text.secondary' }}
          >
            Mac Miller
          </Typography>
        </CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', pl: 1, pb: 1 }}>
          <IconButton aria-label="previous">
            {theme.direction === 'rtl' ? <SkipNextIcon /> : <SkipPreviousIcon />}
          </IconButton>
          <IconButton aria-label="play/pause">
            <PlayArrowIcon sx={{ height: 38, width: 38 }} />
          </IconButton>
          <IconButton aria-label="next">
            {theme.direction === 'rtl' ? <SkipPreviousIcon /> : <SkipNextIcon />}
          </IconButton>
        </Box>
      </Box>
      <CardMedia
        component="img"
        sx={{ width: 151 }}
        image="/static/images/cards/live-from-space.jpg"
        alt="Live from space album cover"
      />
    </Card>
  );
}
```

## 選択中の状態のスタイル（Active state styles）

選択中の状態のCardのスタイルをカスタマイズするには、次の例のように、Card Action Areaコンポーネントに`data-active`属性を付け、`&[data-active]`セレクターでスタイルを当てます。

デモ「SelectActionCard」（[公式サイトで動きを見る](https://mui.com/material-ui/react-card/#active-state-styles)）

![デモ「SelectActionCard」の画面](/images/mui-complete-manual/components/cards/SelectActionCard.png =700x)

:::details SelectActionCard.tsx（コード、67行）
```tsx:SelectActionCard.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';

const cards = [
  {
    id: 1,
    title: 'Plants',
    description: 'Plants are essential for all life.',
  },
  {
    id: 2,
    title: 'Animals',
    description: 'Animals are a part of nature.',
  },
  {
    id: 3,
    title: 'Humans',
    description: 'Humans depend on plants and animals for survival.',
  },
];

function SelectActionCard() {
  const [selectedCard, setSelectedCard] = React.useState(0);
  return (
    <Box
      sx={{
        width: '100%',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(200px, 100%), 1fr))',
        gap: 2,
      }}
    >
      {cards.map((card, index) => (
        <Card key={card.id}>
          <CardActionArea
            onClick={() => setSelectedCard(index)}
            data-active={selectedCard === index ? '' : undefined}
            sx={{
              height: '100%',
              '&[data-active]': {
                backgroundColor: 'action.selected',
                '&:hover': {
                  backgroundColor: 'action.selectedHover',
                },
              },
            }}
          >
            <CardContent sx={{ height: '100%' }}>
              <Typography variant="h5" component="div">
                {card.title}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {card.description}
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>
      ))}
    </Box>
  );
}

export default SelectActionCard;
```
:::

着想を得たい場合は、[MUI Treasuryのカスタマイズの例](https://mui-treasury.com/primitive/card)を見てください。

# 紙の面（Paper）

Paperコンポーネントは、内容を浮き上がった面の上に表示するための入れ物です。

:::message
【この本の注釈】このページの要点
- Paperは、テーマの影を`elevation` propで当てる面のコンポーネントです
- `elevation`は`0`から`24`までで既定値は`1`です。ダークモードでは、値を上げると背景の色も明るくなります
- 影の無い枠付きの面は`variant="outlined"`、角を四角にするには`square`を使います
- 汎用の入れ物だけが要るなら、BoxやContainerも選べます
:::

## はじめに（Introduction）

Material Designでは、面のコンポーネントと影のスタイルは、現実の物の見え方から強く影響を受けています。

Material UIは、この考え方をPaperコンポーネントで実装しています。Paperは入れ物のような面で、テーマからbox-shadowの値を取り出す[`elevation`](#%E3%82%A8%E3%83%AC%E3%83%99%E3%83%BC%E3%82%B7%E3%83%A7%E3%83%B3%EF%BC%88elevation%EF%BC%89) propを持ちます。

:::message
Paperコンポーネントは、[Material Designのエレベーションの仕組み](https://m2.material.io/design/environment/elevation.html#elevation-in-material-design)に従うデザインに最も向いています。この仕組みは、現実の世界で光が影を落とす様子を再現するためのものです。

汎用の入れ物だけが必要なら、[Box](https://mui.com/material-ui/react-box/)や[Container](https://mui.com/material-ui/react-container/)のコンポーネントを使うほうがよいかもしれません。
:::

デモ「SimplePaper」（[公式サイトで動きを見る](https://mui.com/material-ui/react-paper/#introduction)）

![デモ「SimplePaper」の画面](/images/mui-complete-manual/components/paper/SimplePaper.png =700x)

```tsx
<Paper elevation={0} />
<Paper />
<Paper elevation={3} />
```

:::details SimplePaper.tsx（コードの全体、22行）
```tsx:SimplePaper.tsx
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';

export default function SimplePaper() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        '& > :not(style)': {
          m: 1,
          width: 128,
          height: 128,
        },
      }}
    >
      <Paper elevation={0} />
      <Paper />
      <Paper elevation={3} />
    </Box>
  );
}
```
:::

## コンポーネント（Component）

```jsx
import Paper from '@mui/material/Paper';
```

## カスタマイズ（Customization）

### エレベーション（Elevation）

影を使って階層を表すには、`elevation` propを使います。Paperコンポーネントのエレベーションの既定の段階は`1`です。このpropは`0`から`24`までの値を受け取ります。数が大きいほど、Paperは背景から遠く離れて見えます。

ダークモードでは、エレベーションを上げると背景の色も明るくなります。これは、CSSのプロパティ`background-image`で半透明のグラデーションを当てることで行っています。

:::message alert
上で述べたダークモードの動作は、Paperコンポーネントを上書きするときに混乱を招くことがあります。`background-color`のプロパティを変えても、明るくする陰影には効かないためです。上書きするには、新しい背景の値を使うか、`background-color`と`background-image`の両方の値をカスタマイズする必要があります。
:::

デモ「Elevation」（[公式サイトで動きを見る](https://mui.com/material-ui/react-paper/#elevation)）

![デモ「Elevation」の画面](/images/mui-complete-manual/components/paper/Elevation.png =700x)

```tsx:Elevation.tsx
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import { createTheme, ThemeProvider, styled } from '@mui/material/styles';

const Item = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  textAlign: 'center',
  color: theme.palette.text.secondary,
  height: 60,
  lineHeight: '60px',
}));

const darkTheme = createTheme({ palette: { mode: 'dark' } });
const lightTheme = createTheme({ palette: { mode: 'light' } });

export default function Elevation() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        {[lightTheme, darkTheme].map((theme, index) => (
          <Grid key={index} size={6}>
            <ThemeProvider theme={theme}>
              <Box
                sx={{
                  p: 2,
                  borderRadius: 2,
                  bgcolor: 'background.default',
                  display: 'grid',
                  gridTemplateColumns: { md: '1fr 1fr' },
                  gap: 2,
                }}
              >
                {[0, 1, 2, 3, 4, 6, 8, 12, 16, 24].map((elevation) => (
                  <Item key={elevation} elevation={elevation}>
                    {`elevation=${elevation}`}
                  </Item>
                ))}
              </Box>
            </ThemeProvider>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
```

### バリアント（Variants）

影の無い平らな枠付きのPaperにするには、`variant` propを`"outlined"`にします。

デモ「Variants」（[公式サイトで動きを見る](https://mui.com/material-ui/react-paper/#variants)）

![デモ「Variants」の画面](/images/mui-complete-manual/components/paper/Variants.png =700x)

```tsx
<DemoPaper variant="elevation">default variant</DemoPaper>
<DemoPaper variant="outlined">outlined variant</DemoPaper>
```

:::details Variants.tsx（コードの全体、20行）
```tsx:Variants.tsx
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';

const DemoPaper = styled(Paper)(({ theme }) => ({
  width: 120,
  height: 120,
  padding: theme.spacing(2),
  ...theme.typography.body2,
  textAlign: 'center',
}));

export default function Variants() {
  return (
    <Stack direction="row" spacing={2}>
      <DemoPaper variant="elevation">default variant</DemoPaper>
      <DemoPaper variant="outlined">outlined variant</DemoPaper>
    </Stack>
  );
}
```
:::

### 角（Corners）

Paperコンポーネントは、既定で角が丸くなっています。角を四角にするには、`square` propを足します。

デモ「SquareCorners」（[公式サイトで動きを見る](https://mui.com/material-ui/react-paper/#corners)）

![デモ「SquareCorners」の画面](/images/mui-complete-manual/components/paper/SquareCorners.png =700x)

```tsx
<DemoPaper square={false}>rounded corners</DemoPaper>
<DemoPaper square>square corners</DemoPaper>
```

:::details SquareCorners.tsx（コードの全体、20行）
```tsx:SquareCorners.tsx
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';

const DemoPaper = styled(Paper)(({ theme }) => ({
  width: 120,
  height: 120,
  padding: theme.spacing(2),
  ...theme.typography.body2,
  textAlign: 'center',
}));

export default function SquareCorners() {
  return (
    <Stack direction="row" spacing={2}>
      <DemoPaper square={false}>rounded corners</DemoPaper>
      <DemoPaper square>square corners</DemoPaper>
    </Stack>
  );
}
```
:::

## 構造（Anatomy）

Paperコンポーネントは、内容を包む1つのルートの`<div>`でできています。

```html
<div class="MuiPaper-root">
  <!-- Paper contents -->
</div>
```

# APIリファレンス

## Card API

ReactのCardコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Card](#%E3%82%AB%E3%83%BC%E3%83%89%EF%BC%88card%EF%BC%89)

### インポート（Import）
```jsx
import Card from '@mui/material/Card';
// or
import { Card } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[Paper](https://mui.com/material-ui/api/paper/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| raised | bool | false | trueの場合、カードに浮き上がったスタイルを当てます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Cardでも[Paper](https://mui.com/material-ui/api/paper/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiCard`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiCard-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Card/Card.js)を見ることを検討してください。

## CardActionArea API

ReactのCardActionAreaコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Card](#%E3%82%AB%E3%83%BC%E3%83%89%EF%BC%88card%EF%BC%89)

### インポート（Import）
```jsx
import CardActionArea from '@mui/material/CardActionArea';
// or
import { CardActionArea } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[ButtonBase](https://mui.com/material-ui/api/button-base/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| slotProps | { focusHighlight?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { focusHighlight?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、CardActionAreaでも[ButtonBase](https://mui.com/material-ui/api/button-base/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiCardActionArea`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiCardActionArea-root | ButtonBase | ルートをレンダーするコンポーネントです。 |
| focusHighlight | .MuiCardActionArea-focusHighlight | span | focusHighlightを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-focusVisible |  | 操作の領域がキーボードでフォーカスされているときに、ButtonBaseのルート要素に適用される状態のクラスです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/CardActionArea/CardActionArea.js)を見ることを検討してください。

## CardActions API

ReactのCardActionsコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Card](#%E3%82%AB%E3%83%BC%E3%83%89%EF%BC%88card%EF%BC%89)

### インポート（Import）
```jsx
import CardActions from '@mui/material/CardActions';
// or
import { CardActions } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| disableSpacing | bool | false | trueの場合、アクションに追加のマージンが付きません。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiCardActions`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiCardActions-root | root | ルート要素に適用されるスタイルです。 |
| .MuiCardActions-spacing | spacing | disableSpacing={true}でない場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/CardActions/CardActions.js)を見ることを検討してください。

## CardContent API

ReactのCardContentコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Card](#%E3%82%AB%E3%83%BC%E3%83%89%EF%BC%88card%EF%BC%89)

### インポート（Import）
```jsx
import CardContent from '@mui/material/CardContent';
// or
import { CardContent } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| component | elementType | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiCardContent`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiCardContent-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/CardContent/CardContent.js)を見ることを検討してください。

## CardHeader API

ReactのCardHeaderコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Card](#%E3%82%AB%E3%83%BC%E3%83%89%EF%BC%88card%EF%BC%89)

### インポート（Import）
```jsx
import CardHeader from '@mui/material/CardHeader';
// or
import { CardHeader } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| action | node | \- | カードのヘッダーに表示するアクションです。 |
| avatar | node | \- | 表示するAvatar要素です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#cardheader-api)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disableTypography | bool | false | trueの場合、subheaderとtitleをTypographyコンポーネントで包みません。titleのテキストと、任意のsubheaderのテキストを自分でTypographyコンポーネントで包んで、別のTypographyのバリアントでレンダーしたいときに役立ちます。 |
| slotProps | { action?: func\| object, avatar?: func\| object, content?: func\| object, root?: func\| object, subheader?: func\| object, title?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { action?: elementType, avatar?: elementType, content?: elementType, root?: elementType, subheader?: elementType, title?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| subheader | node | \- | コンポーネントの中身です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| title | node | \- | コンポーネントの中身です。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiCardHeader`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiCardHeader-root | 'div' | ルートのスロットをレンダーするコンポーネントです。 |
| avatar | .MuiCardHeader-avatar | 'div' | avatarスロットを描画するコンポーネントです。 |
| action | .MuiCardHeader-action | 'div' | actionスロットをレンダーするコンポーネントです。 |
| content | .MuiCardHeader-content | 'div' | contentスロットをレンダーするコンポーネントです。 |
| title | .MuiCardHeader-title | Typography | titleスロットを描画するコンポーネントです（disableTypographyがtrueでない場合）。このコンポーネントに求められる条件は[このガイド](https://mui.com/material-ui/api/typography/#props)を参照してください。 |
| subheader | .MuiCardHeader-subheader | Typography | subheaderスロットを描画するコンポーネントです（disableTypographyがtrueでない場合）。このコンポーネントに求められる条件は[このガイド](https://mui.com/material-ui/api/typography/#props)を参照してください。 |

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/CardHeader/CardHeader.js)を見ることを検討してください。

## CardMedia API

ReactのCardMediaコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Card](#%E3%82%AB%E3%83%BC%E3%83%89%EF%BC%88card%EF%BC%89)

### インポート（Import）
```jsx
import CardMedia from '@mui/material/CardMedia';
// or
import { CardMedia } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-4)を参照してください。 |
| component | elementType | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| image | string | 背景の画像として表示する画像です。imageとsrcのどちらかのpropを指定する必要があります。呼び出し側でheightを指定しないと画像が見えない点に注意してください。 |
| src | string | imageプロパティの別名です。メディアのコンポーネントでだけ使えます。メディアのコンポーネントはvideo、audio、picture、iframe、imgです。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiCardMedia`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiCardMedia-img | img | component="picture or img"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiCardMedia-media | media | component="video, audio, picture, iframe, or img"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiCardMedia-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/CardMedia/CardMedia.js)を見ることを検討してください。
