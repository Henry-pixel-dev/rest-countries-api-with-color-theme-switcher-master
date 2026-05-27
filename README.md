# Frontend Mentor - REST Countries API with color theme switcher solution

This is a solution to the [REST Countries API with color theme switcher challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/rest-countries-api-with-color-theme-switcher-5cacc469fec04111f7b848ca). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)




## Overview

### The challenge

Users should be able to:

- See all countries from the API on the homepage
- Search for a country using an `input` field
- Filter countries by region
- Click on a country to see more detailed information on a separate page
- Click through to the border countries on the detail page
- Toggle the color scheme between light and dark mode *(optional)*



### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://rest-countries-api-with-color-theme-mu.vercel.app/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library
- [Next.js](https://nextjs.org/) - React framework
- [Styled Components](https://tailwindcss.com/) - For styles



### What I learned

Learned about the use of axion and also learned about dynamic loading of data , before rendering the component , came across new hook useMemo , yet to firgue what is all about

To see how you can add code snippets, see below:

```html
<label key={region} className='text-sm font-bold text-grey-400 dark:text-white cursor-pointer'>
          <input type="radio" name="region" value={region} className='peer hidden' 
          value={region} 
          onChange={(e) => handleRegionFilter(e.target.value)}
          />
          <span className='block py-1 hover:font-extrabold peer-checked:font-extrabold'>{region}</span>
        </label>
```
```css
body {
  font-family: 'Nunito Sans', sans-serif;
}
```
```js
const newCountries = useMemo(() => {
        return [...countries]
        .sort(() => Math.random() - 0.5)
        .slice(0, 8)
    }, [countries])
```


### Continued development

learn more about more about fetching of data and build more complex project and get better at it 



### AI Collaboration

Describe how you used AI tools (if any) during this project. This helps demonstrate your ability to work effectively with AI assistants.

- What tools did you use ? claude
- How did you use them ? (generating boilerplate) giving it the exact prompt i want saving time in writing code 
- What worked well? it was fast , and it was efficient
- What didn't? i am confused if it is still following the intrution in the claude.Md file 



## Author

- Website - [Add your name here](https://www.your-site.com)
- Frontend Mentor - [@Henry-pixel-dev](https://www.frontendmentor.io/profile/@Henry-pixel-dev)
- Twitter - [@Histobloq](https://www.twitter.com/@Histobloq)


