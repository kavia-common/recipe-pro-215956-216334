#!/bin/bash
cd /home/kavia/workspace/code-generation/recipe-pro-215956-216334/RecipeProMonolithicApplication
npm run build
EXIT_CODE=$?
if [ $EXIT_CODE -ne 0 ]; then
   exit 1
fi

